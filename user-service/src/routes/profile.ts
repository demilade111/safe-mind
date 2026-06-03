import { Router } from "express";
import { verifyToken } from "@safe-mind/verify-token";
import {
  createProfile,
  getProfile,
  getProfileById,
  getCounselors,
  updateProfile,
  deleteProfile,
} from "../controllers/profile.controller";

const router = Router();

router.post("/profile", verifyToken, createProfile);
router.get("/profile", verifyToken, getProfile);
router.get("/profile/:id", getProfileById);
router.get("/counselors", getCounselors);
router.patch("/profile", verifyToken, updateProfile);
router.delete("/profile", verifyToken, deleteProfile);

export default router;
