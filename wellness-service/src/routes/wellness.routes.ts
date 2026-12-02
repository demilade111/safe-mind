import { Router } from "express";
import { verifyToken, requireRole } from "@safe-mind/verify-token";
import { validate } from "@safe-mind/http";
import { submitCheckin, getHistory, getCrisisLine, getTrends } from "../controllers/wellness.controller";
import { checkinSchema, crisisQuerySchema, historyQuerySchema } from "../validators/wellness.validator";

const router = Router();

router.post("/checkin", verifyToken, validate({ body: checkinSchema }), submitCheckin);
router.get("/history", verifyToken, validate({ query: historyQuerySchema }), getHistory);
router.get("/crisis-lines", validate({ query: crisisQuerySchema }), getCrisisLine);
router.get("/admin/trends", verifyToken, requireRole("admin"), getTrends);

export default router;
