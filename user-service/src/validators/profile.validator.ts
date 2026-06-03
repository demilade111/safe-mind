import { z } from "zod";

export const createProfileSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  nationality: z.string().min(1, "Nationality is required"),
  languages: z.array(z.string()).min(1, "At least one language is required"),
  bio: z.string().optional(),
  university: z.string().optional(),
  specialties: z.array(z.string()).optional(),
  yearsOfExperience: z.number().int().positive().optional(),
});

export const updateProfileSchema = createProfileSchema.partial();

export type CreateProfileInput = z.infer<typeof createProfileSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
