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

  if (existing) throw new AppError("Already checked in today", 400);

  try {
    const [checkin] = await db
      .insert(checkins)
      .values({ userId, moodScore, note })
      .returning();

    await publishEvent("safemind.checkins", {
      moodScore: checkin.moodScore,
      checkinDate: checkin.checkinDate,
    });

    return checkin;
  } catch (err: any) {
    if (err.code === "23505") throw new AppError("Already checked in today", 400);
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

const crisisLines: Record<string, { name: string; number: string; url?: string }> = {
  Nigeria: { name: "SURPIN", number: "0800-567-8000" },
  Ghana: { name: "Mental Health Authority Ghana", number: "0800-111-222" },
  Kenya: { name: "Befrienders Kenya", number: "+254 722 178 177" },
  India: { name: "iCall", number: "9152987821" },
  Pakistan: { name: "Umang Pakistan", number: "0317-4288665" },
  Bangladesh: { name: "Kaan Pete Roi", number: "01779-554391" },
  "Sri Lanka": { name: "Sumithrayo", number: "+94 11 2696666" },
  Nepal: { name: "TPOF Nepal", number: "1166" },
  China: { name: "Beijing Crisis Line", number: "010-82951332" },
  Indonesia: { name: "Into The Light Indonesia", number: "119 ext 8" },
  Philippines: { name: "Hopeline Philippines", number: "2919" },
  Vietnam: { name: "Vietnam Crisis Line", number: "1800 599 920" },
  Brazil: { name: "CVV Brazil", number: "188" },
  Mexico: { name: "SAPTEL Mexico", number: "55 5259-8121" },
  Colombia: { name: "Linea 106 Colombia", number: "106" },
  Argentina: { name: "Centro de Asistencia al Suicida", number: "135" },
  Egypt: { name: "Egypt Crisis Line", number: "08008880700" },
  Ethiopia: { name: "Yenege Tesfa", number: "+251 116 663 324" },
  Tanzania: { name: "Tanzania Crisis Line", number: "116" },
  "South Africa": { name: "SADAG", number: "0800 456 789" },
  Turkey: { name: "Turkey Crisis Line", number: "182" },
  Ukraine: { name: "Ukraine Crisis Line", number: "7333" },
  Poland: { name: "Telefon Zaufania", number: "116 123" },
  Myanmar: { name: "Myanmar Crisis Line", number: "1333" },
  "United Kingdom": { name: "Samaritans", number: "116 123" },
  Canada: { name: "Talk Suicide Canada", number: "988" },
  "United States": { name: "988 Suicide & Crisis Lifeline", number: "988" },
  Australia: { name: "Lifeline Australia", number: "13 11 14" },
  Germany: { name: "Telefonseelsorge", number: "0800 111 0 111" },
  France: { name: "Numéro National Prévention Suicide", number: "3114" },
};

const DEFAULT_LINE = { name: "International Association for Suicide Prevention", number: "", url: "https://www.iasp.info/resources/Crisis_Centres/" };

export function getCrisisLine(country: string) {
  return crisisLines[country] ?? DEFAULT_LINE;
}
