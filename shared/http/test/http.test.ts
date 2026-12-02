import { test } from "node:test";
import assert from "node:assert/strict";
import express from "express";
import type { AddressInfo } from "net";
import { z } from "zod";
import { AppError } from "../src/errors";
import { asyncHandler } from "../src/handler";
import { uuidParams, validate } from "../src/validate";
import { errorHandler, notFoundHandler, requestContext, securityHeaders } from "../src/middleware";

const silent = { info: () => undefined, warn: () => undefined, error: () => undefined };
const ID = "6f1c2f1e-7d0c-4c8e-9d1a-0b6f9f3f2a11";

function buildApp() {
  const app = express();
  app.use(securityHeaders());
  app.use(requestContext(silent));
  app.use(express.json({ limit: "1kb" }));

  app.post(
    "/items/:id",
    validate({ params: uuidParams("id"), body: z.object({ name: z.string().trim().min(1) }) }),
    (req, res) => res.json({ id: req.params.id, name: req.body.name })
  );
  app.get(
    "/search",
    validate({ query: z.object({ limit: z.coerce.number().int().default(10) }) }),
    (req, res) => res.json(req.query)
  );
  app.get(
    "/missing",
    asyncHandler(async () => {
      throw new AppError("Thing not found", 404);
    })
  );
  app.get(
    "/boom",
    asyncHandler(async () => {
      throw new Error("database exploded");
    })
  );
  app.get(
    "/duplicate",
    asyncHandler(async () => {
      throw Object.assign(new Error("duplicate key"), { code: "23505" });
    })
  );

  app.use(notFoundHandler);
  app.use(errorHandler(silent));
  return app;
}

async function withServer(fn: (base: string) => Promise<void>) {
  const server = buildApp().listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  const { port } = server.address() as AddressInfo;
  try {
    await fn(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

const post = (url: string, body: string) =>
  fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body });

test("validate passes parsed body and params through", async () => {
  await withServer(async (base) => {
    const res = await post(`${base}/items/${ID}`, JSON.stringify({ name: "  Ada  " }));
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { id: ID, name: "Ada" });
  });
});

test("validate rejects bad params with field details", async () => {
  await withServer(async (base) => {
    const res = await post(`${base}/items/not-a-uuid`, JSON.stringify({ name: "Ada" }));
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.equal(body.error, "Validation failed");
    assert.ok(body.details.id);
  });
});

test("validate coerces query values", async () => {
  await withServer(async (base) => {
    const res = await fetch(`${base}/search?limit=25`);
    assert.deepEqual(await res.json(), { limit: 25 });
  });
});

test("AppError maps to its status code", async () => {
  await withServer(async (base) => {
    const res = await fetch(`${base}/missing`);
    assert.equal(res.status, 404);
    assert.deepEqual(await res.json(), { error: "Thing not found" });
  });
});

test("unknown errors become 500 without leaking the message", async () => {
  await withServer(async (base) => {
    const res = await fetch(`${base}/boom`);
    assert.equal(res.status, 500);
    const body = await res.json();
    assert.equal(body.error, "Internal server error");
    assert.equal(body.requestId, res.headers.get("x-request-id"));
    assert.ok(!JSON.stringify(body).includes("exploded"));
  });
});

test("postgres unique violations become 409", async () => {
  await withServer(async (base) => {
    const res = await fetch(`${base}/duplicate`);
    assert.equal(res.status, 409);
  });
});

test("malformed and oversized JSON are rejected cleanly", async () => {
  await withServer(async (base) => {
    const malformed = await post(`${base}/items/${ID}`, "{not json");
    assert.equal(malformed.status, 400);
    const huge = await post(`${base}/items/${ID}`, JSON.stringify({ name: "x".repeat(5000) }));
    assert.equal(huge.status, 413);
  });
});

test("unknown routes return 404 json and security headers are set", async () => {
  await withServer(async (base) => {
    const res = await fetch(`${base}/nope?secret=1`);
    assert.equal(res.status, 404);
    assert.deepEqual(await res.json(), { error: "Route not found", path: "/nope" });
    assert.equal(res.headers.get("x-content-type-options"), "nosniff");
    assert.equal(res.headers.get("x-frame-options"), "DENY");
  });
});

test("an incoming request id is echoed back", async () => {
  await withServer(async (base) => {
    const res = await fetch(`${base}/nope`, { headers: { "x-request-id": "trace-123" } });
    assert.equal(res.headers.get("x-request-id"), "trace-123");
  });
});
