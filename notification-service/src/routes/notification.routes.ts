import { Router } from "express";
import { verifyToken, requireRole } from "@safe-mind/verify-token";
import { uuidParams, validate } from "@safe-mind/http";
import {
  getNotifications,
  getUnreadCount,
  markRead,
  markAllRead,
  getActivitySummary,
} from "../controllers/notification.controller";

const router = Router();

router.use(verifyToken);

router.get("/", getNotifications);
router.get("/unread", getUnreadCount);
router.patch("/read-all", markAllRead);
router.patch("/:id/read", validate({ params: uuidParams("id") }), markRead);
router.get("/analytics/summary", requireRole("admin"), getActivitySummary);

export default router;
