import { Router } from "express";
import { verifyToken } from "@safe-mind/verify-token";
import { getNotifications, getUnreadCount, markRead } from "../controllers/notification.controller";

const router = Router();

router.get("/", verifyToken, getNotifications);
router.get("/unread", verifyToken, getUnreadCount);
router.patch("/:id/read", verifyToken, markRead);

export default router;
