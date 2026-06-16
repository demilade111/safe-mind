import { Router } from "express";
import { verifyToken } from "@safe-mind/verify-token";
import { getFeed, createPost, getComments, createComment } from "../controllers/community.controller";

const router = Router();

router.get("/posts", verifyToken, getFeed);
router.post("/posts", verifyToken, createPost);
router.get("/posts/:postId/comments", verifyToken, getComments);
router.post("/posts/:postId/comment", verifyToken, createComment);

export default router;
