import { z } from "zod";

export const feedQuerySchema = z.object({
  country: z.string({ required_error: "country query param is required" }).trim().min(1).max(100),
});

export const createPostSchema = z.object({
  country: z.string().trim().min(1).max(100),
  content: z.string().trim().min(1).max(2000),
  imageUrl: z
    .string()
    .url()
    .max(1000)
    .refine((value) => value.startsWith("https://"), "Image URL must use https")
    .optional(),
});

export const createCommentSchema = z.object({
  content: z.string().trim().min(1).max(1000),
});

export type FeedQuery = z.infer<typeof feedQuerySchema>;
export type CreatePostInput = z.infer<typeof createPostSchema>;
export type CreateCommentInput = z.infer<typeof createCommentSchema>;
