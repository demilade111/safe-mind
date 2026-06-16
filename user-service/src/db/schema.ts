import { pgTable, pgEnum, uuid, varchar, text, integer, boolean, timestamp } from "drizzle-orm/pg-core";

export const roleEnum = pgEnum("role", ["student", "peer_mentor", "counselor", "admin"]);
export const programTypeEnum = pgEnum("program_type", ["undergraduate", "postgraduate", "phd"]);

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
  bio: text("bio"),
  interests: text("interests").array(),
  specialties: text("specialties").array(),
  yearsOfExperience: integer("years_of_experience"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export type Profile = typeof profiles.$inferSelect;
export type NewProfile = typeof profiles.$inferInsert;
