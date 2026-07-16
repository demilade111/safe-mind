import { pgTable, pgEnum, uuid, varchar, text, integer, boolean, timestamp, decimal, index } from "drizzle-orm/pg-core";

export const roleEnum = pgEnum("role", ["student", "peer_mentor", "counselor", "admin"]);
export const programTypeEnum = pgEnum("program_type", ["undergraduate", "postgraduate", "phd"]);
export const matchStatusEnum = pgEnum("match_status", ["pending", "accepted", "skipped", "ended"]);

export const rooms = pgTable("rooms", {
  id: uuid("id").primaryKey().defaultRandom(),
  matchId: uuid("match_id").notNull().unique(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const messages = pgTable("messages", {
  id: uuid("id").primaryKey().defaultRandom(),
  roomId: uuid("room_id").notNull().references(() => rooms.id, { onDelete: "cascade" }),
  senderId: uuid("sender_id").notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
}, (table) => ({
  roomCreatedIdx: index("messages_room_created_idx").on(table.roomId, table.createdAt),
}));

export const matches = pgTable("matches", {
  id: uuid("id").primaryKey().defaultRandom(),
  studentId: uuid("student_id").notNull(),
  mentorId: uuid("mentor_id").notNull(),
  matchScore: decimal("match_score", { precision: 5, scale: 4 }).notNull(),
  status: matchStatusEnum("status").default("pending").notNull(),
  matchedAt: timestamp("matched_at", { withTimezone: true }).defaultNow().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const profiles = pgTable("profiles", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().unique(),
  role: roleEnum("role").notNull(),
  fullName: varchar("full_name", { length: 255 }).notNull(),
  displayName: varchar("display_name", { length: 100 }),
  homeCountry: varchar("home_country", { length: 100 }).notNull(),
  hostUniversity: varchar("host_university", { length: 255 }),
  programType: programTypeEnum("program_type"),
  arrivalYear: integer("arrival_year"),
  isAvailableAsMentor: boolean("is_available_as_mentor").default(false).notNull(),
  languages: text("languages").array().notNull(),
});

export type Room = typeof rooms.$inferSelect;
export type Message = typeof messages.$inferSelect;
export type NewMessage = typeof messages.$inferInsert;
export type Match = typeof matches.$inferSelect;
export type Profile = typeof profiles.$inferSelect;
