import { pgTable, pgEnum, uuid, varchar, text, integer, timestamp } from "drizzle-orm/pg-core";

export const roleEnum = pgEnum("role", ["student", "counselor"]);

export const profiles = pgTable("profiles", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().unique(),
  role: roleEnum("role").notNull(),
  fullName: varchar("full_name", { length: 255 }).notNull(),
  nationality: varchar("nationality", { length: 100 }).notNull(),
  languages: text("languages").array().notNull(),
  bio: text("bio"),
  university: varchar("university", { length: 255 }),
  specialties: text("specialties").array(),
  yearsOfExperience: integer("years_of_experience"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export type Profile = typeof profiles.$inferSelect;
export type NewProfile = typeof profiles.$inferInsert;
