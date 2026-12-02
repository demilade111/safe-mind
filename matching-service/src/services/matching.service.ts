import { eq, and, ne, or, inArray, desc } from "drizzle-orm";
import { db } from "../db";
import { profiles, matches, Profile } from "../db/schema";
import * as cache from "./cache.service";
import { publish } from "@safe-mind/events";
import { AppError } from "../errors/AppError";
import { scoreMatch } from "./score";

const MATCH_TTL = 86400;

function cacheKey(userId: string): string {
  return `match:${userId}`;
}

async function runAlgorithm(studentId: string) {
  const [student] = await db
    .select()
    .from(profiles)
    .where(eq(profiles.userId, studentId))
    .limit(1);

  if (!student) throw new AppError("Profile not found", 404);

  const availableMentors = await db
    .select()
    .from(profiles)
    .where(
      and(
        eq(profiles.isAvailableAsMentor, true),
        eq(profiles.role, "peer_mentor"),
        ne(profiles.userId, studentId)
      )
    );

  if (availableMentors.length === 0) {
    throw new AppError("No mentors available right now", 404);
  }

  const best = availableMentors
    .map(mentor => ({ ...mentor, matchScore: scoreMatch(student, mentor) }))
    .sort((a, b) => b.matchScore - a.matchScore)[0];

  const [match] = await db
    .insert(matches)
    .values({
      studentId,
      mentorId: best.userId,
      matchScore: String(best.matchScore),
      status: "pending",
    })
    .returning();

  return { match, mentor: best };
}

export async function getMentorList(studentId: string) {
  const [student] = await db
    .select()
    .from(profiles)
    .where(eq(profiles.userId, studentId))
    .limit(1);

  if (!student) throw new AppError("Profile not found", 404);

  const availableMentors = await db
    .select()
    .from(profiles)
    .where(
      and(
        eq(profiles.isAvailableAsMentor, true),
        eq(profiles.role, "peer_mentor"),
        ne(profiles.userId, studentId)
      )
    );

  return availableMentors
    .map(mentor => ({ ...mentor, matchScore: scoreMatch(student, mentor) }))
    .sort((a, b) => b.matchScore - a.matchScore);
}

export async function selectMentor(studentId: string, mentorId: string) {
  const [mentor] = await db
    .select()
    .from(profiles)
    .where(eq(profiles.userId, mentorId))
    .limit(1);

  if (!mentor || !mentor.isAvailableAsMentor) {
    throw new AppError("Mentor not available", 404);
  }

  const [student] = await db
    .select()
    .from(profiles)
    .where(eq(profiles.userId, studentId))
    .limit(1);

  if (!student) throw new AppError("Profile not found", 404);

  const [duplicate] = await db
    .select({ id: matches.id })
    .from(matches)
    .where(
      and(
        eq(matches.studentId, studentId),
        eq(matches.mentorId, mentorId),
        inArray(matches.status, ["pending", "accepted"])
      )
    )
    .limit(1);

  if (duplicate) throw new AppError("You already have an active request with this mentor", 409);

  const matchScore = scoreMatch(student, mentor);

  const [match] = await db
    .insert(matches)
    .values({
      studentId,
      mentorId,
      matchScore: String(matchScore),
      status: "pending",
    })
    .returning();

  await cache.del(cacheKey(studentId));
  return { match, mentor };
}

export async function getActiveMatches(studentId: string) {
  const cached = await cache.get(cacheKey(studentId));
  if (cached) return JSON.parse(cached) as { match: typeof matches.$inferSelect; mentor: Profile }[];

  const activeMatches = await db
    .select()
    .from(matches)
    .where(
      and(
        eq(matches.studentId, studentId),
        inArray(matches.status, ["pending", "accepted"])
      )
    )
    .orderBy(desc(matches.createdAt));

  const results = await Promise.all(
    activeMatches.map(async (match) => {
      const [mentor] = await db
        .select()
        .from(profiles)
        .where(eq(profiles.userId, match.mentorId))
        .limit(1);
      return { match, mentor };
    })
  );

  await cache.set(cacheKey(studentId), JSON.stringify(results), MATCH_TTL);
  return results;
}

export async function getIncomingRequests(mentorId: string) {
  const incoming = await db
    .select()
    .from(matches)
    .where(
      and(
        eq(matches.mentorId, mentorId),
        eq(matches.status, "pending")
      )
    )
    .orderBy(desc(matches.createdAt));

  return Promise.all(
    incoming.map(async (match) => {
      const [student] = await db
        .select()
        .from(profiles)
        .where(eq(profiles.userId, match.studentId))
        .limit(1);
      return { match, student };
    })
  );
}

export async function respondToMatch(mentorId: string, matchId: string, action: "accept" | "decline") {
  const [existing] = await db
    .select()
    .from(matches)
    .where(and(eq(matches.id, matchId), eq(matches.mentorId, mentorId)))
    .limit(1);

  if (!existing) throw new AppError("Match not found", 404);
  if (existing.status !== "pending") throw new AppError("Match is no longer pending", 400);

  const newStatus = action === "accept" ? "accepted" : "skipped";

  const [updated] = await db
    .update(matches)
    .set({ status: newStatus })
    .where(eq(matches.id, matchId))
    .returning();

  await cache.del(cacheKey(existing.studentId));

  if (action === "accept") {
    await publish("match.accepted", {
      recipientId: existing.studentId,
      matchId: existing.id,
    });
  }

  return updated;
}

export async function skipAndRematch(studentId: string) {
  const [current] = await db
    .select()
    .from(matches)
    .where(
      and(
        eq(matches.studentId, studentId),
        inArray(matches.status, ["pending", "accepted"])
      )
    )
    .orderBy(desc(matches.createdAt))
    .limit(1);

  if (current) {
    await db
      .update(matches)
      .set({ status: "skipped" })
      .where(eq(matches.id, current.id));
  }

  await cache.del(cacheKey(studentId));

  const result = await runAlgorithm(studentId);
  return result;
}

export async function acceptMatch(studentId: string) {
  const [current] = await db
    .select()
    .from(matches)
    .where(
      and(
        eq(matches.studentId, studentId),
        eq(matches.status, "pending")
      )
    )
    .orderBy(desc(matches.createdAt))
    .limit(1);

  if (!current) throw new AppError("No pending match to accept", 404);

  const [updated] = await db
    .update(matches)
    .set({ status: "accepted" })
    .where(eq(matches.id, current.id))
    .returning();

  const [mentor] = await db
    .select()
    .from(profiles)
    .where(eq(profiles.userId, updated.mentorId))
    .limit(1);

  await cache.del(cacheKey(studentId));
  return { match: updated, mentor };
}

export async function endMatch(userId: string, matchId: string) {
  const [existing] = await db
    .select()
    .from(matches)
    .where(
      and(
        eq(matches.id, matchId),
        or(eq(matches.studentId, userId), eq(matches.mentorId, userId))
      )
    )
    .limit(1);

  if (!existing) throw new AppError("Match not found", 404);
  if (existing.status !== "pending" && existing.status !== "accepted") {
    throw new AppError("Match is already closed", 400);
  }

  const [updated] = await db
    .update(matches)
    .set({ status: "ended" })
    .where(eq(matches.id, matchId))
    .returning();

  await cache.del(cacheKey(existing.studentId));
  return updated;
}
