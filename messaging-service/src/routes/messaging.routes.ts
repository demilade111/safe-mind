import { Router } from "express";
import { verifyToken } from "@safe-mind/verify-token";
import { uuidParams, validate } from "@safe-mind/http";
import { getRooms, getMessages } from "../controllers/messaging.controller";

const router = Router();

router.use(verifyToken);

router.get("/rooms", getRooms);
router.get("/rooms/:roomId", validate({ params: uuidParams("roomId") }), getMessages);

export default router;
