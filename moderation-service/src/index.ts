import { createLogger } from "@safe-mind/logger";
import { withRetry } from "@safe-mind/db";
import { createApp, startServer } from "@safe-mind/http";
import { pool, runMigrations } from "./db";
import router from "./routes/moderation.routes";

const SERVICE_NAME = "moderation-service";
const log = createLogger(SERVICE_NAME);
const PORT = Number(process.env.PORT) || 3008;

async function start(): Promise<void> {
  await withRetry(() => runMigrations());

  const app = createApp({
    name: SERVICE_NAME,
    log,
    routers: [router],
    ready: () => pool.query("SELECT 1"),
  });

  startServer({ app, port: PORT, log, onShutdown: [() => pool.end()] });
}

start().catch((err) => {
  log.error("failed to start", err);
  process.exit(1);
});
