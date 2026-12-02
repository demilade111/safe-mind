import { asyncHandler } from "@safe-mind/http";
import { currentUser } from "@safe-mind/verify-token";
import type { RespondInput } from "../validators/matching.validator";
import * as matchingService from "../services/matching.service";

export const getMentors = asyncHandler(async (req, res) => {
  res.json(await matchingService.getMentorList(currentUser(req).sub));
});

export const selectMentor = asyncHandler(async (req, res) => {
  const result = await matchingService.selectMentor(currentUser(req).sub, req.params.mentorId);
  res.status(201).json(result);
});

export const getMyMatch = asyncHandler(async (req, res) => {
  res.json(await matchingService.getActiveMatches(currentUser(req).sub));
});

export const getIncomingRequests = asyncHandler(async (req, res) => {
  res.json(await matchingService.getIncomingRequests(currentUser(req).sub));
});

export const respondToMatch = asyncHandler(async (req, res) => {
  const { action } = req.body as RespondInput;
  res.json(await matchingService.respondToMatch(currentUser(req).sub, req.params.matchId, action));
});

export const skipMatch = asyncHandler(async (req, res) => {
  res.json(await matchingService.skipAndRematch(currentUser(req).sub));
});

export const acceptMatch = asyncHandler(async (req, res) => {
  res.json(await matchingService.acceptMatch(currentUser(req).sub));
});

export const endMatch = asyncHandler(async (req, res) => {
  res.json(await matchingService.endMatch(currentUser(req).sub, req.params.matchId));
});
