import { asyncHandler } from "@safe-mind/http";
import { currentUser } from "@safe-mind/verify-token";
import type { CreateProfileInput, UpdateProfileInput } from "../validators/profile.validator";
import * as profileService from "../services/profile.service";

export const createProfile = asyncHandler(async (req, res) => {
  const { sub, role } = currentUser(req);
  const profile = await profileService.createProfile(sub, role, req.body as CreateProfileInput);
  res.status(201).json(profile);
});

export const getProfile = asyncHandler(async (req, res) => {
  const profile = await profileService.getProfile(currentUser(req).sub);
  res.json(profile);
});

export const getProfileById = asyncHandler(async (req, res) => {
  const profile = await profileService.getPublicProfile(req.params.id);
  res.json(profile);
});

export const updateProfile = asyncHandler(async (req, res) => {
  const profile = await profileService.updateProfile(currentUser(req).sub, req.body as UpdateProfileInput);
  res.json(profile);
});

export const getCounselors = asyncHandler(async (_req, res) => {
  const counselors = await profileService.getCounselors();
  res.json(counselors);
});

export const deleteProfile = asyncHandler(async (req, res) => {
  await profileService.deleteProfile(currentUser(req).sub);
  res.status(204).send();
});
