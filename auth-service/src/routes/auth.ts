import { Router } from "express";
import { verifyToken } from "@safe-mind/verify-token";
import { createRateLimiter } from "@safe-mind/rate-limiter";
import { validate } from "@safe-mind/http";
import { signup, login, me } from "../controllers/auth.controller";
import { loginSchema, signupSchema } from "../validators/auth.validator";

const router = Router();

const authRateLimiter = createRateLimiter({ windowSeconds: 900, max: 10, keyPrefix: "auth" });

router.post("/signup", authRateLimiter, validate({ body: signupSchema }), signup);
router.post("/login", authRateLimiter, validate({ body: loginSchema }), login);
router.get("/me", verifyToken, me);

export default router;
