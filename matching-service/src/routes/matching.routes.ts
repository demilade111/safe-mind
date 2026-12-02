import { Router } from "express";
import { verifyToken } from "@safe-mind/verify-token";
import { uuidParams, validate } from "@safe-mind/http";
import {
  getMentors,
  selectMentor,
  getMyMatch,
  skipMatch,
  acceptMatch,
  getIncomingRequests,
  respondToMatch,
  endMatch,
} from "../controllers/matching.controller";
import { respondSchema } from "../validators/matching.validator";

const router = Router();

router.use(verifyToken);

router.get("/mentors", getMentors);
router.post("/select/:mentorId", validate({ params: uuidParams("mentorId") }), selectMentor);
router.get("/my-match", getMyMatch);
router.post("/skip", skipMatch);
router.post("/accept", acceptMatch);
router.get("/incoming", getIncomingRequests);
router.patch("/:matchId/respond", validate({ params: uuidParams("matchId"), body: respondSchema }), respondToMatch);
router.post("/:matchId/end", validate({ params: uuidParams("matchId") }), endMatch);

export default router;
