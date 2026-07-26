import express from "express";
import { createServer } from "http";
import { Server, Socket } from "socket.io";
import { verifyJwt, TokenPayload } from "@safe-mind/verify-token";
import { createCorsMiddleware } from "@safe-mind/cors";
import { createLogger } from "@safe-mind/logger";
import { withRetry } from "@safe-mind/db";
import { createRateLimiter } from "@safe-mind/rate-limiter";
import { publish } from "@safe-mind/events";
import { runMigrations } from "./db";
import messagingRouter from "./routes/messaging.routes";
import * as messagingService from "./services/messaging.service";

const SERVICE_NAME = "messaging-service";
const log = createLogger(SERVICE_NAME);
const PORT = Number(process.env.PORT) || 3005;

type AuthedSocket = Socket & { userId: string };

async function start(): Promise<void> {
  await withRetry(() => runMigrations());

  const app = express();
  app.use(createCorsMiddleware());
  app.use(express.json());
  app.use(createRateLimiter({ windowSeconds: 300, max: 300, keyPrefix: SERVICE_NAME }));

  app.get("/health", (_req, res) => res.json({ status: "ok", service: SERVICE_NAME }));
  app.use(messagingRouter);

  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: { origin: process.env.CORS_ORIGINS?.split(",") ?? "*" },
  });

  io.use((socket, next) => {
    const token = socket.handshake.auth?.token as string | undefined;
    if (!token) return next(new Error("no token"));
    try {
      const payload = verifyJwt(token) as TokenPayload;
      (socket as AuthedSocket).userId = payload.sub;
      next();
    } catch {
      next(new Error("invalid token"));
    }
  });

  io.on("connection", (socket) => {
    const userId = (socket as AuthedSocket).userId;
    log.info(`socket connected: ${userId}`);

    socket.on("join", async ({ roomId }: { roomId: string }) => {
      const member = await messagingService.isMember(userId, roomId);
      if (!member) return socket.emit("error", "not a member of this room");
      socket.join(roomId);
      log.info(`${userId} joined ${roomId}`);
    });

    socket.on("message:send", async ({ roomId, content }: { roomId: string; content: string }) => {
      if (!content?.trim()) return;

      const member = await messagingService.isMember(userId, roomId);
      if (!member) return socket.emit("error", "not a member of this room");

      const message = await messagingService.saveMessage(roomId, userId, content.trim());
      io.to(roomId).emit("message:received", message);

      const recipientId = await messagingService.getRecipientId(roomId, userId);
      if (recipientId) {
        await publish("message.sent", {
          recipientId,
          roomId,
          preview: message.content.slice(0, 140),
        });
      }
    });

    socket.on("disconnect", () => log.info(`socket disconnected: ${userId}`));
  });

  httpServer.listen(PORT, () => log.info(`listening on :${PORT}`));
}

start().catch((err) => {
  log.error("failed to start:", err);
  process.exit(1);
});
