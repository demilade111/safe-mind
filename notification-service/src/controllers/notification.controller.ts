import { asyncHandler } from "@safe-mind/http";
import { currentUser } from "@safe-mind/verify-token";
import * as notificationService from "../services/notification.service";

export const getNotifications = asyncHandler(async (req, res) => {
  res.json(await notificationService.listForUser(currentUser(req).sub));
});

export const getUnreadCount = asyncHandler(async (req, res) => {
  res.json({ count: await notificationService.unreadCount(currentUser(req).sub) });
});

export const markRead = asyncHandler(async (req, res) => {
  res.json(await notificationService.markRead(currentUser(req).sub, req.params.id));
});

export const markAllRead = asyncHandler(async (req, res) => {
  res.json({ updated: await notificationService.markAllRead(currentUser(req).sub) });
});

export const getActivitySummary = asyncHandler(async (_req, res) => {
  res.json(await notificationService.getActivitySummary());
});
