import { Router } from "express";
import { verifyToken } from "@safe-mind/verify-token";
import { submitCheckin, getHistory, getCrisisLine } from "../controllers/wellness.controller";

const router = Router();

router.post("/checkin", verifyToken, submitCheckin);
router.get("/history", verifyToken, getHistory);
router.get("/crisis-lines", getCrisisLine);

export default router;
