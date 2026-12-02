import { randomUUID } from "crypto";
import type { ErrorRequestHandler, RequestHandler } from "express";
import type { Logger } from "@safe-mind/logger";
import { AppError } from "./errors";

const REQUEST_ID_HEADER = "x-request-id";

export function securityHeaders(): RequestHandler {
  return (_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("Referrer-Policy", "no-referrer");
    res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
    next();
  };
}

export function requestContext(log: Logger, quietPaths: string[] = ["/health", "/ready"]): RequestHandler {
  return (req, res, next) => {
    const incoming = req.header(REQUEST_ID_HEADER);
    const requestId = incoming && incoming.length <= 128 ? incoming : randomUUID();
    res.locals.requestId = requestId;
    res.setHeader(REQUEST_ID_HEADER, requestId);

    const started = process.hrtime.bigint();
    res.on("finish", () => {
      if (quietPaths.includes(req.path)) return;
      const durationMs = Number(process.hrtime.bigint() - started) / 1e6;
      const entry = {
        requestId,
        method: req.method,
        path: req.originalUrl.split("?")[0],
        status: res.statusCode,
        durationMs: Math.round(durationMs * 10) / 10,
      };
      if (res.statusCode >= 500) log.error("request failed", entry);
      else log.info("request", entry);
    });
    next();
  };
}

export const notFoundHandler: RequestHandler = (req, res) => {
  res.status(404).json({ error: "Route not found", path: req.originalUrl.split("?")[0] });
};

type ErrorWithCode = { code?: string; type?: string; message?: string; stack?: string; statusCode?: number };

export function errorHandler(log: Logger): ErrorRequestHandler {
  return (err, req, res, _next) => {
    if (res.headersSent) return;

    if (err instanceof AppError) {
      res.status(err.statusCode).json({ error: err.message, ...(err.details ? { details: err.details } : {}) });
      return;
    }

    const e = err as ErrorWithCode;

    if (typeof e.statusCode === "number" && e.statusCode >= 400 && e.statusCode < 500) {
      res.status(e.statusCode).json({ error: e.message });
      return;
    }

    if (e.type === "entity.parse.failed") {
      res.status(400).json({ error: "Request body is not valid JSON" });
      return;
    }
    if (e.type === "entity.too.large") {
      res.status(413).json({ error: "Request body is too large" });
      return;
    }
    if (e.code === "22P02") {
      res.status(400).json({ error: "Invalid identifier" });
      return;
    }
    if (e.code === "23505") {
      res.status(409).json({ error: "This record already exists" });
      return;
    }

    const requestId = res.locals.requestId as string | undefined;
    log.error("unhandled error", {
      requestId,
      method: req.method,
      path: req.originalUrl.split("?")[0],
      error: e.message,
      stack: e.stack,
    });
    res.status(500).json({ error: "Internal server error", requestId });
  };
}
