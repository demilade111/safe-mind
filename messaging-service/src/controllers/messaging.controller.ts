import { asyncHandler } from "@safe-mind/http";
import { currentUser } from "@safe-mind/verify-token";
import * as messagingService from "../services/messaging.service";

export const getRooms = asyncHandler(async (req, res) => {
  res.json(await messagingService.getRoomsForUser(currentUser(req).sub));
});

export const getMessages = asyncHandler(async (req, res) => {
  res.json(await messagingService.getHistory(currentUser(req).sub, req.params.roomId));
});
