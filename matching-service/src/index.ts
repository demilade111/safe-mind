import express from "express";
import { createCorsMiddleware } from "@safe-mind/cors";
import { createLogger } from "@safe-mind/logger";
import { runMigrations } from "./db";
import matchingRouter from "./routes/matching.routes";
import { withRetry } from "@safe-mind/db";

const SERVICE_NAME = "matching-service";
const log = createLogger(SERVICE_NAME);
const PORT = Number(process.env.PORT) || 3004;

async function start(): Promise<void> {
  await withRetry(() => runMigrations());

  const app = express();

  app.use(createCorsMiddleware());
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ status: "ok", service: SERVICE_NAME });
  });

  app.use(matchingRouter);

  app.listen(PORT, () => {
    log.info(`listening on :${PORT}`);
  });
}

start().catch((err) => {
  log.error("failed to start:", err);
  process.exit(1);
});
