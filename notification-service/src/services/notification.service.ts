import { eq, and, desc, count, gte, sql } from "drizzle-orm";
import { db } from "../db";
import { notifications, NewNotification, analyticsEvents } from "../db/schema";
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

export async function markAllRead(userId: string): Promise<number> {
  const updated = await db
    .update(notifications)
    .set({ read: true })
    .where(and(eq(notifications.userId, userId), eq(notifications.read, false)))
    .returning({ id: notifications.id });
  return updated.length;
}

export async function recordAnalyticsEvent(eventType: string, payload: unknown): Promise<void> {
  await db.insert(analyticsEvents).values({ eventType, payload });
}

export type ActivitySummary = {
  eventType: string;
  day: string;
  count: number;
};

export async function getActivitySummary(days = 30): Promise<ActivitySummary[]> {
  const rows = await db
    .select({
      eventType: analyticsEvents.eventType,
      day: sql<string>`date_trunc('day', ${analyticsEvents.receivedAt})`,
      count: sql<string>`count(*)`,
    })
    .from(analyticsEvents)
    .where(gte(analyticsEvents.receivedAt, sql`now() - (${days}::int * interval '1 day')`))
    .groupBy(analyticsEvents.eventType, sql`date_trunc('day', ${analyticsEvents.receivedAt})`)
    .orderBy(sql`date_trunc('day', ${analyticsEvents.receivedAt})`);

  return rows.map((row) => ({
    eventType: row.eventType,
    day: row.day,
    count: Number(row.count),
  }));
}
