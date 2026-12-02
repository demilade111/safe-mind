import { asyncHandler } from "@safe-mind/http";
import { currentUser } from "@safe-mind/verify-token";
import type { CheckinInput, CrisisQuery, HistoryQuery } from "../validators/wellness.validator";
import * as wellnessService from "../services/wellness.service";
import { getCrisisLine as lookupCrisisLine } from "../data/crisisLines";

export const submitCheckin = asyncHandler(async (req, res) => {
  const { moodScore, note } = req.body as CheckinInput;
  const checkin = await wellnessService.submitCheckin(currentUser(req).sub, moodScore, note);
  res.status(201).json(checkin);
});

export const getHistory = asyncHandler(async (req, res) => {
  const { limit } = req.query as unknown as HistoryQuery;
  res.json(await wellnessService.getHistory(currentUser(req).sub, limit));
});

export const getCrisisLine = asyncHandler(async (req, res) => {
  const { country } = req.query as unknown as CrisisQuery;
  res.json(lookupCrisisLine(country));
});

export const getTrends = asyncHandler(async (_req, res) => {
  res.json(await wellnessService.getAnonymizedTrends());
});
