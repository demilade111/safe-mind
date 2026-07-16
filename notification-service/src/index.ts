import express from "express";
import { createCorsMiddleware } from "@safe-mind/cors";
import { createLogger } from "@safe-mind/logger";
import { withRetry } from "@safe-mind/db";
import { runMigrations } from "./db";
import notificationRouter from "./routes/notification.routes";
import { startConsumers } from "./consumers";

const SERVICE_NAME = "notification-service";
const log = createLogger(SERVICE_NAME);
const PORT = Number(process.env.PORT) || 3009;

async function start(): Promise<void> {
  await withRetry(() => runMigrations());
  await withRetry(() => startConsumers());

  const app = express();
  app.use(createCorsMiddleware());
  app.use(express.json());

  app.get("/health", (_req, res) => res.json({ status: "ok", service: SERVICE_NAME }));
  app.use(notificationRouter);

  app.listen(PORT, () => log.info(`listening on :${PORT}`));
}

start().catch((err) => {
  log.error("failed to start:", err);
  process.exit(1);
});
