import { Request, Response } from "express";
import { AuthRequest } from "@safe-mind/verify-token";
import { createLogger } from "@safe-mind/logger";
import { createPostSchema, createCommentSchema } from "../validators/community.validator";
import { AppError } from "../errors/AppError";
import * as communityService from "../services/community.service";

const log = createLogger("community-service");

export async function getFeed(req: Request, res: Response) {
  const country = String(req.query.country ?? "");
  if (!country) return res.status(400).json({ error: "country query param is required" });
  try {
    const feed = await communityService.getFeed(country);
    return res.status(200).json(feed);
  } catch (err) {
    log.error("getFeed error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function createPost(req: Request, res: Response) {
  const { sub } = (req as AuthRequest).user;

  const parsed = createPostSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten().fieldErrors });
  }

  try {
    const post = await communityService.createPost(
      sub,
      parsed.data.country,
      parsed.data.content,
      parsed.data.imageUrl
    );
    return res.status(201).json(post);
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    log.error("createPost error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function getComments(req: Request, res: Response) {
  const { postId } = req.params;
  try {
    const comments = await communityService.getComments(postId);
    return res.status(200).json(comments);
  } catch (err) {
    log.error("getComments error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function createComment(req: Request, res: Response) {
  const { sub } = (req as AuthRequest).user;
  const { postId } = req.params;

  const parsed = createCommentSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten().fieldErrors });
  }

  try {
    const comment = await communityService.createComment(postId, sub, parsed.data.content);
    return res.status(201).json(comment);
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    log.error("createComment error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
