import { Router } from "express";
import { verifyToken } from "@safe-mind/verify-token";
import { uuidParams, validate } from "@safe-mind/http";
import {
  createProfile,
  getProfile,
  getProfileById,
  getCounselors,
  updateProfile,
  deleteProfile,
} from "../controllers/profile.controller";
import { createProfileSchema, updateProfileSchema } from "../validators/profile.validator";

const router = Router();

router.post("/profile", verifyToken, validate({ body: createProfileSchema }), createProfile);
router.get("/profile", verifyToken, getProfile);
router.get("/profile/:id", validate({ params: uuidParams("id") }), getProfileById);
router.get("/counselors", getCounselors);
router.patch("/profile", verifyToken, validate({ body: updateProfileSchema }), updateProfile);
router.delete("/profile", verifyToken, deleteProfile);

export default router;
