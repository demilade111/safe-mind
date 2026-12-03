import { eq, and, gte, desc, sql } from "drizzle-orm";
import { publishEvent } from "@safe-mind/kafka";
import { db } from "../db";
import { checkins } from "../db/schema";
import { AppError } from "../errors/AppError";

export async function submitCheckin(userId: string, moodScore: number, note?: string) {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const [existing] = await db
    .select()
    .from(checkins)
    .where(and(eq(checkins.userId, userId), gte(checkins.checkedInAt, startOfDay)))
    .limit(1);

  if (existing) throw new AppError("Already checked in today", 409);

  try {
    const [checkin] = await db
      .insert(checkins)
      .values({ userId, moodScore, note })
      .returning();

    void publishEvent("safemind.checkins", {
      moodScore: checkin.moodScore,
      checkinDate: checkin.checkinDate,
    });

    return checkin;
  } catch (err) {
    if ((err as { code?: string }).code === "23505") throw new AppError("Already checked in today", 409);
    throw err;
  }
}

export async function getHistory(userId: string, limit = 30) {
  return db
    .select()
    .from(checkins)
    .where(eq(checkins.userId, userId))
    .orderBy(desc(checkins.checkedInAt))
    .limit(limit);
}

export type WellnessTrend = {
  day: string;
  averageMood: number;
  checkinCount: number;
};

export async function getAnonymizedTrends(days = 30): Promise<WellnessTrend[]> {
  const rows = await db
    .select({
      day: sql<string>`${checkins.checkinDate}`,
      averageMood: sql<string>`avg(${checkins.moodScore})`,
      checkinCount: sql<string>`count(*)`,
    })
    .from(checkins)
    .where(gte(checkins.checkinDate, sql`current_date - ${days}::int`))
    .groupBy(checkins.checkinDate)
    .orderBy(checkins.checkinDate);

  return rows.map((row) => ({
    day: row.day,
    averageMood: Number(Number(row.averageMood).toFixed(2)),
    checkinCount: Number(row.checkinCount),
  }));
}
