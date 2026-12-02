import { createLogger } from "@safe-mind/logger";
import { withRetry } from "@safe-mind/db";
import { createApp, startServer } from "@safe-mind/http";
import { pool, runMigrations } from "./db";
import router from "./routes/notification.routes";
import { startConsumers } from "./consumers";
import { startAnalyticsConsumers } from "./analyticsConsumers";

const SERVICE_NAME = "notification-service";
const log = createLogger(SERVICE_NAME);
const PORT = Number(process.env.PORT) || 3009;

function startInBackground(name: string, task: () => Promise<void>): void {
  withRetry(task, 10, 5000)
    .then(() => log.info(`${name} consumers running`))
    .catch((err) => log.error(`${name} consumers could not start`, err));
}

async function start(): Promise<void> {
  await withRetry(() => runMigrations());

  const app = createApp({
    name: SERVICE_NAME,
    log,
    routers: [router],
    ready: () => pool.query("SELECT 1"),
  });

  startServer({ app, port: PORT, log, onShutdown: [() => pool.end()] });

  startInBackground("rabbitmq", startConsumers);
  startInBackground("kafka", startAnalyticsConsumers);
}

start().catch((err) => {
  log.error("failed to start", err);
  process.exit(1);
});
