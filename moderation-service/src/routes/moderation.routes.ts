import { Router } from "express";
import { verifyToken } from "@safe-mind/verify-token";
import { check, getFlags, resolveFlag } from "../controllers/moderation.controller";

const router = Router();

router.post("/check", check);
router.get("/flags", verifyToken, getFlags);
router.patch("/flags/:flagId", verifyToken, resolveFlag);

export default router;
