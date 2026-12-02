import { eq } from "drizzle-orm";
import { db } from "../db";
import { profiles } from "../db/schema";
import { AppError } from "../errors/AppError";
import { CreateProfileInput, UpdateProfileInput } from "../validators/profile.validator";

export async function createProfile(
  userId: string,
  role: "student" | "peer_mentor" | "counselor" | "admin",
  data: CreateProfileInput
): Promise<typeof profiles.$inferSelect> {
  const [existing] = await db
    .select({ id: profiles.id })
    .from(profiles)
    .where(eq(profiles.userId, userId))
    .limit(1);

  if (existing) {
    throw new AppError("Profile already exists.", 409);
  }

  const [profile] = await db
    .insert(profiles)
    .values({ userId, role, ...data })
    .returning();

  return profile;
}

export async function getProfile(
  userId: string
): Promise<typeof profiles.$inferSelect> {
  const [profile] = await db
    .select()
    .from(profiles)
    .where(eq(profiles.userId, userId))
    .limit(1);

  if (!profile) {
    throw new AppError("Profile not found.", 404);
  }

  return profile;
}

type Profile = typeof profiles.$inferSelect;

export type PublicProfile = Omit<Profile, "id" | "fullName" | "createdAt" | "updatedAt"> & {
  fullName: string | null;
};

export function toPublicProfile(profile: Profile): PublicProfile {
  const { id: _id, createdAt: _createdAt, updatedAt: _updatedAt, fullName, ...rest } = profile;
  return { ...rest, fullName: profile.role === "counselor" ? fullName : null };
}

export async function getPublicProfile(userId: string): Promise<PublicProfile> {
  const [profile] = await db
    .select()
    .from(profiles)
    .where(eq(profiles.userId, userId))
    .limit(1);

  if (!profile) {
    throw new AppError("Profile not found.", 404);
  }

  return toPublicProfile(profile);
}

export async function updateProfile(
  userId: string,
  data: UpdateProfileInput
): Promise<typeof profiles.$inferSelect> {
  const [existing] = await db
    .select({ id: profiles.id })
    .from(profiles)
    .where(eq(profiles.userId, userId))
    .limit(1);

  if (!existing) {
    throw new AppError("Profile not found.", 404);
  }

  const [updated] = await db
    .update(profiles)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(profiles.userId, userId))
    .returning();

  return updated;
}

export async function getCounselors(): Promise<PublicProfile[]> {
  const rows = await db
    .select()
    .from(profiles)
    .where(eq(profiles.role, "counselor"));
  return rows.map(toPublicProfile);
}

export async function deleteProfile(userId: string): Promise<void> {
  const [existing] = await db
    .select({ id: profiles.id })
    .from(profiles)
    .where(eq(profiles.userId, userId))
    .limit(1);

  if (!existing) {
    throw new AppError("Profile not found.", 404);
  }

  await db.delete(profiles).where(eq(profiles.userId, userId));
}
