import { z } from "zod";

export const createPostSchema = z.object({
  country: z.string().min(1).max(100),
  content: z.string().min(1).max(2000),
  imageUrl: z.string().url().max(1000).optional(),
});

export const createCommentSchema = z.object({
  content: z.string().min(1).max(1000),
});

export type CreatePostInput = z.infer<typeof createPostSchema>;
export type CreateCommentInput = z.infer<typeof createCommentSchema>;
