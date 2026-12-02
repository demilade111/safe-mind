import { Request, Response } from "express";
import { AuthRequest } from "@safe-mind/verify-token";
import { createLogger } from "@safe-mind/logger";
import { AppError } from "../errors/AppError";
import * as notificationService from "../services/notification.service";

const log = createLogger("notification-service");

export async function getNotifications(req: Request, res: Response) {
  const { sub } = (req as AuthRequest).user;
  try {
    const items = await notificationService.listForUser(sub);
    return res.status(200).json(items);
  } catch (err) {
    log.error("getNotifications error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function getUnreadCount(req: Request, res: Response) {
  const { sub } = (req as AuthRequest).user;
  try {
    const value = await notificationService.unreadCount(sub);
    return res.status(200).json({ count: value });
  } catch (err) {
    log.error("getUnreadCount error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function markRead(req: Request, res: Response) {
  const { sub } = (req as AuthRequest).user;
  const { id } = req.params;
  try {
    const updated = await notificationService.markRead(sub, id);
    return res.status(200).json(updated);
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    log.error("markRead error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function markAllRead(req: Request, res: Response) {
  const { sub } = (req as AuthRequest).user;
  try {
    const updated = await notificationService.markAllRead(sub);
    return res.status(200).json({ updated });
  } catch (err) {
    log.error("markAllRead error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function getActivitySummary(_req: Request, res: Response) {
  try {
    const summary = await notificationService.getActivitySummary();
    return res.status(200).json(summary);
  } catch (err) {
    log.error("getActivitySummary error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
