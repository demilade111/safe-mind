import { z } from "zod";

export const respondSchema = z.object({
  action: z.enum(["accept", "decline"], {
    errorMap: () => ({ message: "action must be accept or decline" }),
  }),
});

export type RespondInput = z.infer<typeof respondSchema>;
