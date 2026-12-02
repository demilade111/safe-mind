import { z } from "zod";

export const createBookingSchema = z.object({
  scheduledAt: z
    .string()
    .datetime({ offset: true, message: "Invalid date format" })
    .refine((value) => new Date(value).getTime() > Date.now(), "Session must be scheduled in the future"),
});

export const updateBookingSchema = z.object({
  status: z.enum(["confirmed", "rejected", "cancelled"]),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;
export type UpdateBookingInput = z.infer<typeof updateBookingSchema>;
