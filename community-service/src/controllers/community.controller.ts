import { asyncHandler } from "@safe-mind/http";
import { currentUser } from "@safe-mind/verify-token";
import type { CreateCommentInput, CreatePostInput, FeedQuery } from "../validators/community.validator";
import * as communityService from "../services/community.service";

export const getFeed = asyncHandler(async (req, res) => {
  const { country } = req.query as unknown as FeedQuery;
  res.json(await communityService.getFeed(country));
});

export const createPost = asyncHandler(async (req, res) => {
  const { country, content, imageUrl } = req.body as CreatePostInput;
  const post = await communityService.createPost(currentUser(req).sub, country, content, imageUrl);
  res.status(201).json(post);
});

export const getComments = asyncHandler(async (req, res) => {
  res.json(await communityService.getComments(req.params.postId));
});

export const createComment = asyncHandler(async (req, res) => {
  const { content } = req.body as CreateCommentInput;
  const comment = await communityService.createComment(req.params.postId, currentUser(req).sub, content);
  res.status(201).json(comment);
});
