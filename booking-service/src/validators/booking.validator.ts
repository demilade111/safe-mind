import { z } from "zod";

export const createBookingSchema = z.object({
  scheduledAt: z.string().datetime("Invalid date format"),
});

export const updateBookingSchema = z.object({
  status: z.enum(["confirmed", "rejected", "cancelled"]),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;
export type UpdateBookingInput = z.infer<typeof updateBookingSchema>;
