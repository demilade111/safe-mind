import express from "express";
import { runMigrations } from "./db";
import authRouter from "./routes/auth";
import { withRetry } from "@safe-mind/db";

const SERVICE_NAME = "auth-service";
const PORT = Number(process.env.PORT) || 3001;

async function start(): Promise<void> {
  await withRetry(() => runMigrations());

  const app = express();

  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ status: "ok", service: SERVICE_NAME });
  });

  app.use(authRouter);

  app.listen(PORT, () => {
    console.log(`[${SERVICE_NAME}] listening on :${PORT}`);
  });
}

start().catch((err) => {
  console.error(`[${SERVICE_NAME}] failed to start:`, err);
  process.exit(1);
});
