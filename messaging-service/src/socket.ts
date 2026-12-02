import type { Server as HttpServer } from "http";
import { Server, type Socket } from "socket.io";
import { verifyJwt } from "@safe-mind/verify-token";
import { publish } from "@safe-mind/events";
import type { Logger } from "@safe-mind/logger";
import * as messagingService from "./services/messaging.service";
import { joinRoomSchema, sendMessageSchema, MAX_MESSAGE_LENGTH } from "./validators/messaging.validator";

type ChatMessage = Awaited<ReturnType<typeof messagingService.saveMessage>>;

type ClientEvents = {
  join: (payload: unknown) => void;
  "message:send": (payload: unknown) => void;
};

type ServerEvents = {
  error: (message: string) => void;
  "message:received": (message: ChatMessage) => void;
};

type SocketData = { userId: string };
type ChatServer = Server<ClientEvents, ServerEvents, Record<string, never>, SocketData>;
type ChatSocket = Socket<ClientEvents, ServerEvents, Record<string, never>, SocketData>;

const SEND_WINDOW_MS = 10_000;
const SEND_LIMIT = 20;

function allowedOrigins(): string[] | string {
  const origins = process.env.CORS_ORIGINS?.split(",").map((origin) => origin.trim()).filter(Boolean);
  return origins && origins.length > 0 ? origins : "*";
}

function sendThrottle() {
  const sent: number[] = [];
  return () => {
    const now = Date.now();
    while (sent.length && now - sent[0] > SEND_WINDOW_MS) sent.shift();
    if (sent.length >= SEND_LIMIT) return false;
    sent.push(now);
    return true;
  };
}

export function attachChat(httpServer: HttpServer, log: Logger): ChatServer {
  const io: ChatServer = new Server(httpServer, {
    cors: { origin: allowedOrigins() },
    maxHttpBufferSize: 16 * 1024,
  });

  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (typeof token !== "string" || !token) return next(new Error("no token"));
    try {
      (socket as ChatSocket).data.userId = verifyJwt(token).sub;
      next();
    } catch {
      next(new Error("invalid token"));
    }
  });

  io.on("connection", (raw) => {
    const socket = raw as ChatSocket;
    const { userId } = socket.data;
    const canSend = sendThrottle();

    socket.on("join", async (payload) => {
      const parsed = joinRoomSchema.safeParse(payload);
      if (!parsed.success) {
        socket.emit("error", "invalid room");
        return;
      }

      try {
        if (!(await messagingService.isMember(userId, parsed.data.roomId))) {
          socket.emit("error", "not a member of this room");
          return;
        }
        await socket.join(parsed.data.roomId);
      } catch (err) {
        log.error("join failed", { userId, roomId: parsed.data.roomId }, err);
        socket.emit("error", "could not join room");
      }
    });

    socket.on("message:send", async (payload) => {
      const parsed = sendMessageSchema.safeParse(payload);
      if (!parsed.success) {
        socket.emit("error", `message must be 1-${MAX_MESSAGE_LENGTH} characters`);
        return;
      }
      if (!canSend()) {
        socket.emit("error", "you are sending messages too quickly");
        return;
      }

      const { roomId, content } = parsed.data;

      try {
        if (!(await messagingService.isMember(userId, roomId))) {
          socket.emit("error", "not a member of this room");
          return;
        }

        const message = await messagingService.saveMessage(roomId, userId, content);
        io.to(roomId).emit("message:received", message);

        const recipientId = await messagingService.getRecipientId(roomId, userId);
        if (recipientId) {
          await publish("message.sent", { recipientId, roomId }).catch((err) =>
            log.warn("message.sent event not published", err)
          );
        }
      } catch (err) {
        log.error("message:send failed", { userId, roomId }, err);
        socket.emit("error", "message could not be sent");
      }
    });
  });

  return io;
}
