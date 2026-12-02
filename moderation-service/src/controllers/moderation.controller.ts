import { asyncHandler } from "@safe-mind/http";
import type { CheckInput } from "../validators/moderation.validator";
import * as moderationService from "../services/moderation.service";

export const check = asyncHandler(async (req, res) => {
  const { contentType, contentId, authorId, content } = req.body as CheckInput;
  res.json(await moderationService.check(contentType, contentId, authorId, content));
});

export const getFlags = asyncHandler(async (_req, res) => {
  res.json(await moderationService.getPendingFlags());
});

export const resolveFlag = asyncHandler(async (req, res) => {
  res.json(await moderationService.resolveFlag(req.params.flagId));
});
