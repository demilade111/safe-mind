import { Request, Response } from "express";
import { AuthRequest } from "@safe-mind/verify-token";
import { AppError } from "../errors/AppError";
import { createProfileSchema, updateProfileSchema } from "../validators/profile.validator";
import * as profileService from "../services/profile.service";

export async function createProfile(req: Request, res: Response) {
  const result = createProfileSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: result.error.flatten().fieldErrors,
    });
  }

  try {
    const { sub, role } = (req as AuthRequest).user;
    const profile = await profileService.createProfile(sub, role, result.data);
    return res.status(201).json(profile);
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    console.error("[user-service] createProfile error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function getProfile(req: Request, res: Response) {
  try {
    const { sub } = (req as AuthRequest).user;
    const profile = await profileService.getProfile(sub);
    return res.status(200).json(profile);
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    console.error("[user-service] getProfile error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function getProfileById(req: Request, res: Response) {
  try {
    const profile = await profileService.getProfileById(req.params.id);
    return res.status(200).json(profile);
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    console.error("[user-service] getProfileById error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function updateProfile(req: Request, res: Response) {
  const result = updateProfileSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: result.error.flatten().fieldErrors,
    });
  }

  try {
    const { sub } = (req as AuthRequest).user;
    const profile = await profileService.updateProfile(sub, result.data);
    return res.status(200).json(profile);
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    console.error("[user-service] updateProfile error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function getCounselors(_req: Request, res: Response) {
  try {
    const counselors = await profileService.getCounselors();
    return res.status(200).json(counselors);
  } catch (err) {
    console.error("[user-service] getCounselors error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function deleteProfile(req: Request, res: Response) {
  try {
    const { sub } = (req as AuthRequest).user;
    await profileService.deleteProfile(sub);
    return res.status(204).send();
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    console.error("[user-service] deleteProfile error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
