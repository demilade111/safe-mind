import { eq, and, or, desc } from "drizzle-orm";
import { db } from "../db";
import { rooms, messages, matches, profiles, Message } from "../db/schema";
import { AppError } from "../errors/AppError";
import { messageCipher } from "../lib/crypto";

function displayNameFor(name: string | null): string {
  return name ?? "Anonymous";
}

function decryptMessage(message: Message): Message {
  return { ...message, content: messageCipher().decrypt(message.content) };
}

async function ensureRoom(matchId: string): Promise<string> {
  const [existing] = await db.select().from(rooms).where(eq(rooms.matchId, matchId)).limit(1);
  if (existing) return existing.id;

  const [created] = await db.insert(rooms).values({ matchId }).returning();
  return created.id;
}

export type RoomView = {
  roomId: string;
  matchId: string;
  otherUserId: string;
  otherName: string;
};

export async function getRoomsForUser(userId: string): Promise<RoomView[]> {
  const accepted = await db
    .select()
    .from(matches)
    .where(
      and(
        eq(matches.status, "accepted"),
        or(eq(matches.studentId, userId), eq(matches.mentorId, userId))
      )
    );

  const result: RoomView[] = [];
  for (const match of accepted) {
    const roomId = await ensureRoom(match.id);
    const otherUserId = match.studentId === userId ? match.mentorId : match.studentId;

    const [other] = await db
      .select({ displayName: profiles.displayName })
      .from(profiles)
      .where(eq(profiles.userId, otherUserId))
      .limit(1);

    result.push({
      roomId,
      matchId: match.id,
      otherUserId,
      otherName: displayNameFor(other?.displayName ?? null),
    });
  }

  return result;
}

export async function isMember(userId: string, roomId: string): Promise<boolean> {
  const [room] = await db.select().from(rooms).where(eq(rooms.id, roomId)).limit(1);
  if (!room) return false;

  const [match] = await db.select().from(matches).where(eq(matches.id, room.matchId)).limit(1);
  if (!match) return false;

  return match.studentId === userId || match.mentorId === userId;
}

export async function getHistory(userId: string, roomId: string, limit = 50) {
  const member = await isMember(userId, roomId);
  if (!member) throw new AppError("Not a member of this room", 403);

  const recent = await db
    .select()
    .from(messages)
    .where(eq(messages.roomId, roomId))
    .orderBy(desc(messages.createdAt))
    .limit(limit);

  return recent.reverse().map(decryptMessage);
}

export async function saveMessage(roomId: string, senderId: string, content: string) {
  const [message] = await db
    .insert(messages)
    .values({ roomId, senderId, content: messageCipher().encrypt(content) })
    .returning();
  return { ...message, content };
}

export async function getRecipientId(roomId: string, senderId: string): Promise<string | null> {
  const [room] = await db.select().from(rooms).where(eq(rooms.id, roomId)).limit(1);
  if (!room) return null;

  const [match] = await db.select().from(matches).where(eq(matches.id, room.matchId)).limit(1);
  if (!match) return null;

  return match.studentId === senderId ? match.mentorId : match.studentId;
}
