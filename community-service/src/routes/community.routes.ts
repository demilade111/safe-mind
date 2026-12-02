import { Router } from "express";
import { verifyToken } from "@safe-mind/verify-token";
import { uuidParams, validate } from "@safe-mind/http";
import { getFeed, createPost, getComments, createComment } from "../controllers/community.controller";
import { createCommentSchema, createPostSchema, feedQuerySchema } from "../validators/community.validator";

const router = Router();

router.use(verifyToken);

router.get("/posts", validate({ query: feedQuerySchema }), getFeed);
router.post("/posts", validate({ body: createPostSchema }), createPost);
router.get("/posts/:postId/comments", validate({ params: uuidParams("postId") }), getComments);
router.post(
  "/posts/:postId/comment",
  validate({ params: uuidParams("postId"), body: createCommentSchema }),
  createComment
);

export default router;
