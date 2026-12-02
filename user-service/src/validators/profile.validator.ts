import { z } from "zod";

export const createProfileSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required").max(255),
  displayName: z.string().trim().max(100, "Display name must be 100 characters or fewer").optional(),
  homeCountry: z.string().trim().min(1, "Home country is required").max(100),
  hostUniversity: z.string().trim().max(255).optional(),
  programType: z.enum(["undergraduate", "postgraduate", "phd"]).optional(),
  arrivalYear: z.number().int().min(2000).max(2035).optional(),
  isAvailableAsMentor: z.boolean().optional(),
  languages: z.array(z.string().trim().min(1).max(50)).min(1, "At least one language is required").max(15),
  bio: z.string().max(1000, "Bio must be 1000 characters or fewer").optional(),
  interests: z.array(z.string().trim().min(1).max(50)).max(20).optional(),
  specialties: z.array(z.string().trim().min(1).max(80)).max(20).optional(),
  yearsOfExperience: z.number().int().min(0).max(70).optional(),
});

export const updateProfileSchema = createProfileSchema.partial();

export type CreateProfileInput = z.infer<typeof createProfileSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
