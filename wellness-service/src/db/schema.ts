import { pgTable, uuid, integer, text, timestamp, date, uniqueIndex } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const checkins = pgTable("checkins", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull(),
  moodScore: integer("mood_score").notNull(),
  note: text("note"),
  checkedInAt: timestamp("checked_in_at", { withTimezone: true }).defaultNow().notNull(),
  checkinDate: date("checkin_date").default(sql`CURRENT_DATE`).notNull(),
}, (table) => ({
  onePerDayIdx: uniqueIndex("checkins_one_per_day_idx").on(table.userId, table.checkinDate),
}));

export type Checkin = typeof checkins.$inferSelect;
export type NewCheckin = typeof checkins.$inferInsert;
