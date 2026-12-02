import { Router } from "express";
import { verifyToken } from "@safe-mind/verify-token";
import { getMentors, selectMentor, getMyMatch, skipMatch, acceptMatch, getIncomingRequests, respondToMatch, endMatch } from "../controllers/matching.controller";

const router = Router();

router.get("/mentors", verifyToken, getMentors);
router.post("/select/:mentorId", verifyToken, selectMentor);
router.get("/my-match", verifyToken, getMyMatch);
router.post("/skip", verifyToken, skipMatch);
router.post("/accept", verifyToken, acceptMatch);
router.get("/incoming", verifyToken, getIncomingRequests);
router.patch("/:matchId/respond", verifyToken, respondToMatch);
router.post("/:matchId/end", verifyToken, endMatch);

export default router;
