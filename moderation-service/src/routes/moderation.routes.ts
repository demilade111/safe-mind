import { Router } from "express";
import { verifyToken, requireRole } from "@safe-mind/verify-token";
import { uuidParams, validate } from "@safe-mind/http";
import { check, getFlags, resolveFlag } from "../controllers/moderation.controller";
import { checkSchema } from "../validators/moderation.validator";

const router = Router();

router.post("/check", validate({ body: checkSchema }), check);
router.get("/flags", verifyToken, requireRole("admin"), getFlags);
router.patch(
  "/flags/:flagId",
  verifyToken,
  requireRole("admin"),
  validate({ params: uuidParams("flagId") }),
  resolveFlag
);

export default router;
