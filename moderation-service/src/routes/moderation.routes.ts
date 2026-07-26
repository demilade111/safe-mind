import { Router } from "express";
import { verifyToken, requireRole } from "@safe-mind/verify-token";
import { check, getFlags, resolveFlag } from "../controllers/moderation.controller";

const router = Router();

router.post("/check", check);
router.get("/flags", verifyToken, requireRole("admin"), getFlags);
router.patch("/flags/:flagId", verifyToken, requireRole("admin"), resolveFlag);

export default router;
