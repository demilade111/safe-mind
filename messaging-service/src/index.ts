import express from "express";
import { createServer } from "http";
import { Server, Socket } from "socket.io";
import { verifyJwt, TokenPayload } from "@safe-mind/verify-token";
import { createLogger } from "@safe-mind/logger";
import { withRetry } from "@safe-mind/db";
import { eq } from "drizzle-orm";
import { db, runMigrations } from "./db";
import { rooms, messages } from "./db/schema";

const SERVICE_NAME = "messaging-service";
const log = createLogger(SERVICE_NAME);
const PORT = Number(process.env.PORT) || 3005;

type AuthedSocket = Socket & { userId: string };

async function start(): Promise<void> {
  await withRetry(() => runMigrations());

  const app = express();
  app.use(express.json());
  app.get("/health", (_req, res) => res.json({ status: "ok", service: SERVICE_NAME }));

  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: { origin: process.env.CORS_ORIGINS?.split(",") ?? "*" },
  });

  // 1. AUTH — runs once, when a socket first connects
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

  // 2. CONNECTION — this socket is now authenticated
  io.on("connection", (socket) => {
    const userId = (socket as AuthedSocket).userId;
    log.info(`socket connected: ${userId}`);

    // 3. JOIN — add this connection to a room (after checking membership)
    socket.on("join", async ({ roomId }: { roomId: string }) => {
      const [room] = await db.select().from(rooms).where(eq(rooms.id, roomId)).limit(1);
      if (!room) return socket.emit("error", "room not found");

      socket.join(roomId);
      log.info(`${userId} joined ${roomId}`);
    });

    // 4. SEND — save to DB, then broadcast live to the room
    socket.on("message:send", async ({ roomId, content }: { roomId: string; content: string }) => {
      if (!content?.trim()) return;

      const [message] = await db
        .insert(messages)
        .values({ roomId, senderId: userId, content })
        .returning();

      io.to(roomId).emit("message:received", message);
    });

    socket.on("disconnect", () => log.info(`socket disconnected: ${userId}`));
  });

  httpServer.listen(PORT, () => log.info(`listening on :${PORT}`));
}

start().catch((err) => {
  log.error("failed to start:", err);
  process.exit(1);
});
