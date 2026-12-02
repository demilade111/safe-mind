import express, { type Express, type Router } from "express";
import { createServer, type Server } from "http";
import { createCorsMiddleware } from "@safe-mind/cors";
import { createRateLimiter } from "@safe-mind/rate-limiter";
import type { Logger } from "@safe-mind/logger";
import { errorHandler, notFoundHandler, requestContext, securityHeaders } from "./middleware";

type AppOptions = {
  name: string;
  log: Logger;
  routers: Router[];
  ready?: () => Promise<unknown>;
  rateLimit?: { windowSeconds: number; max: number } | false;
  bodyLimit?: string;
};

export function createApp({ name, log, routers, ready, rateLimit, bodyLimit = "100kb" }: AppOptions): Express {
  const app = express();
  const startedAt = Date.now();

  app.disable("x-powered-by");
  app.set("trust proxy", 1);
  app.use(securityHeaders());
  app.use(requestContext(log));
  app.use(createCorsMiddleware());
  app.use(express.json({ limit: bodyLimit }));

  app.get("/health", (_req, res) => {
    res.json({ status: "ok", service: name, uptimeSeconds: Math.round((Date.now() - startedAt) / 1000) });
  });

  app.get("/ready", async (_req, res) => {
    try {
      if (ready) await ready();
      res.json({ status: "ready", service: name });
    } catch (err) {
      log.warn("readiness check failed", { error: (err as Error).message });
      res.status(503).json({ status: "unavailable", service: name });
    }
  });

  if (rateLimit !== false) {
    const limits = rateLimit ?? { windowSeconds: 300, max: 300 };
    app.use(createRateLimiter({ ...limits, keyPrefix: name }));
  }

  for (const router of routers) app.use(router);

  app.use(notFoundHandler);
  app.use(errorHandler(log));

  return app;
}

type ServerOptions = {
  app: Express;
  port: number;
  log: Logger;
  onShutdown?: Array<() => Promise<unknown> | unknown>;
  shutdownTimeoutMs?: number;
};

export function startServer({ app, port, log, onShutdown = [], shutdownTimeoutMs = 10_000 }: ServerOptions): Server {
  const server = createServer(app);
  let closing = false;

  async function shutdown(signal: string) {
    if (closing) return;
    closing = true;
    log.info(`received ${signal}, shutting down`);

    const timer = setTimeout(() => {
      log.error("shutdown timed out, forcing exit");
      process.exit(1);
    }, shutdownTimeoutMs);
    timer.unref();

    await new Promise<void>((resolve) => server.close(() => resolve()));
    for (const hook of onShutdown) {
      try {
        await hook();
      } catch (err) {
        log.warn("shutdown hook failed", { error: (err as Error).message });
      }
    }
    process.exit(0);
  }

  process.once("SIGTERM", () => void shutdown("SIGTERM"));
  process.once("SIGINT", () => void shutdown("SIGINT"));

  server.listen(port, () => log.info(`listening on :${port}`));
  return server;
}
