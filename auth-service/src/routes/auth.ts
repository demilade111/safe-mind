import { Router } from "express";
import { verifyToken } from "@safe-mind/verify-token";
import { signup, login, me } from "../controllers/auth.controller";

const router = Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/me", verifyToken, me);

export default router;
