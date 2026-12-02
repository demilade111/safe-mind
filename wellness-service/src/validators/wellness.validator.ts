import { z } from "zod";

export const HISTORY_DEFAULT = 30;
export const HISTORY_MAX = 90;

export const checkinSchema = z.object({
  moodScore: z.number().int().min(1).max(5),
  note: z.string().trim().max(500).optional(),
});

export const historyQuerySchema = z.object({
  limit: z.coerce
    .number()
    .int()
    .positive()
    .catch(HISTORY_DEFAULT)
    .default(HISTORY_DEFAULT)
    .transform((value) => Math.min(value, HISTORY_MAX)),
});

export const crisisQuerySchema = z.object({
  country: z.string().trim().max(100).catch("").default(""),
});

export type CheckinInput = z.infer<typeof checkinSchema>;
export type HistoryQuery = z.infer<typeof historyQuerySchema>;
export type CrisisQuery = z.infer<typeof crisisQuerySchema>;
