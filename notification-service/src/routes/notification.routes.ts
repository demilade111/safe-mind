import { Router } from "express";
import { verifyToken, requireRole } from "@safe-mind/verify-token";
import { getNotifications, getUnreadCount, markRead, markAllRead, getActivitySummary } from "../controllers/notification.controller";

const router = Router();

router.get("/", verifyToken, getNotifications);
router.get("/unread", verifyToken, getUnreadCount);
router.patch("/read-all", verifyToken, markAllRead);
router.patch("/:id/read", verifyToken, markRead);
router.get("/analytics/summary", verifyToken, requireRole("admin"), getActivitySummary);

export default router;
