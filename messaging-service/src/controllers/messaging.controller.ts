import { Request, Response } from "express";
import { AuthRequest } from "@safe-mind/verify-token";
import { createLogger } from "@safe-mind/logger";
import { AppError } from "../errors/AppError";
import * as messagingService from "../services/messaging.service";

const log = createLogger("messaging-service");

export async function getRooms(req: Request, res: Response) {
  const { sub } = (req as AuthRequest).user;
  try {
    const rooms = await messagingService.getRoomsForUser(sub);
    return res.status(200).json(rooms);
  } catch (err) {
    log.error("getRooms error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function getMessages(req: Request, res: Response) {
  const { sub } = (req as AuthRequest).user;
  const { roomId } = req.params;
  try {
    const messages = await messagingService.getHistory(sub, roomId);
    return res.status(200).json(messages);
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    log.error("getMessages error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
