import { Router } from "express";
import { verifyToken, requireRole } from "@safe-mind/verify-token";
import { submitCheckin, getHistory, getCrisisLine, getTrends } from "../controllers/wellness.controller";

const router = Router();

router.post("/checkin", verifyToken, submitCheckin);
router.get("/history", verifyToken, getHistory);
router.get("/crisis-lines", getCrisisLine);
router.get("/admin/trends", verifyToken, requireRole("admin"), getTrends);

export default router;
