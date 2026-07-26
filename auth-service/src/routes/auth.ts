import { Router } from "express";
import { verifyToken } from "@safe-mind/verify-token";
import { createRateLimiter } from "@safe-mind/rate-limiter";
import { signup, login, me } from "../controllers/auth.controller";

const router = Router();

const authRateLimiter = createRateLimiter({ windowSeconds: 900, max: 10, keyPrefix: "auth" });

router.post("/signup", authRateLimiter, signup);
router.post("/login", authRateLimiter, login);
router.get("/me", verifyToken, me);

export default router;
