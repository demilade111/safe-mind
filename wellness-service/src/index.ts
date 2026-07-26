import express from "express";
import { createCorsMiddleware } from "@safe-mind/cors";
import { createLogger } from "@safe-mind/logger";
import { createRateLimiter } from "@safe-mind/rate-limiter";
import { withRetry } from "@safe-mind/db";
import { runMigrations } from "./db";
import wellnessRouter from "./routes/wellness.routes";

const SERVICE_NAME = "wellness-service";
const log = createLogger(SERVICE_NAME);
const PORT = Number(process.env.PORT) || 3006;

async function start(): Promise<void> {
  await withRetry(() => runMigrations());

  const app = express();

  app.use(createCorsMiddleware());
  app.use(express.json());
  app.use(createRateLimiter({ windowSeconds: 300, max: 300, keyPrefix: SERVICE_NAME }));

  app.get("/health", (_req, res) => {
    res.json({ status: "ok", service: SERVICE_NAME });
  });

  app.use(wellnessRouter);

  app.listen(PORT, () => {
    log.info(`listening on :${PORT}`);
  });
}

start().catch((err) => {
  log.error("failed to start:", err);
  process.exit(1);
});
