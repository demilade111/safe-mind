import { z } from "zod";

export const checkSchema = z.object({
  contentType: z.enum(["post", "comment"]),
  contentId: z.string().uuid(),
  authorId: z.string().uuid(),
  content: z.string().min(1).max(2000),
});

export type CheckInput = z.infer<typeof checkSchema>;
