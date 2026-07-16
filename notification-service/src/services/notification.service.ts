import { eq, and, desc, count } from "drizzle-orm";
import { db } from "../db";
import { notifications, NewNotification } from "../db/schema";
import { AppError } from "../errors/AppError";

export async function create(input: NewNotification) {
  const [created] = await db.insert(notifications).values(input).returning();
  return created;
}

export async function listForUser(userId: string, limit = 30) {
  return db
    .select()
    .from(notifications)
    .where(eq(notifications.userId, userId))
    .orderBy(desc(notifications.createdAt))
    .limit(limit);
}

export async function unreadCount(userId: string): Promise<number> {
  const [row] = await db
    .select({ value: count() })
    .from(notifications)
    .where(and(eq(notifications.userId, userId), eq(notifications.read, false)));
  return row?.value ?? 0;
}

export async function markRead(userId: string, id: string) {
  const [updated] = await db
    .update(notifications)
    .set({ read: true })
    .where(and(eq(notifications.id, id), eq(notifications.userId, userId)))
    .returning();

  if (!updated) throw new AppError("Notification not found", 404);
  return updated;
}
