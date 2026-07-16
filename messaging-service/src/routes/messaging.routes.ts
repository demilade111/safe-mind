import { Router } from "express";
import { verifyToken } from "@safe-mind/verify-token";
import { getRooms, getMessages } from "../controllers/messaging.controller";

const router = Router();

router.get("/rooms", verifyToken, getRooms);
router.get("/rooms/:roomId", verifyToken, getMessages);

export default router;
