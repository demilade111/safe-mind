import { createLogger } from "@safe-mind/logger";
import { withRetry } from "@safe-mind/db";
import { createApp, startServer } from "@safe-mind/http";
import { pool, runMigrations } from "./db";
import router from "./routes/messaging.routes";
import { messageCipher } from "./lib/crypto";
import { attachChat } from "./socket";

const SERVICE_NAME = "messaging-service";
const log = createLogger(SERVICE_NAME);
const PORT = Number(process.env.PORT) || 3005;

async function start(): Promise<void> {
  messageCipher();
  await withRetry(() => runMigrations());

  const app = createApp({
    name: SERVICE_NAME,
    log,
    routers: [router],
    ready: () => pool.query("SELECT 1"),
  });

  const server = startServer({ app, port: PORT, log, onShutdown: [() => pool.end()] });
  const io = attachChat(server, log);
  server.on("close", () => void io.close());
}

start().catch((err) => {
  log.error("failed to start", err);
  process.exit(1);
});
