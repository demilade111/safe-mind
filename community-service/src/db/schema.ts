import {
  pgTable,
  pgEnum,
  uuid,
  varchar,
  text,
  integer,
  boolean,
  timestamp,
  index,
} from "drizzle-orm/pg-core";

export const roleEnum = pgEnum("role", ["student", "peer_mentor", "counselor", "admin"]);
export const programTypeEnum = pgEnum("program_type", ["undergraduate", "postgraduate", "phd"]);
export const contentStatusEnum = pgEnum("content_status", ["visible", "hidden", "pending"]);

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

export const posts = pgTable("posts", {
  id: uuid("id").primaryKey().defaultRandom(),
  authorId: uuid("author_id").notNull(),
  country: varchar("country", { length: 100 }).notNull(),
  content: text("content").notNull(),
  imageUrl: text("image_url"),
  status: contentStatusEnum("status").default("visible").notNull(),
  crisisDetected: boolean("crisis_detected").default(false).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
}, (table) => ({
  countryCreatedIdx: index("posts_country_created_idx").on(table.country, table.createdAt),
}));

export const comments = pgTable("comments", {
  id: uuid("id").primaryKey().defaultRandom(),
  postId: uuid("post_id").notNull().references(() => posts.id, { onDelete: "cascade" }),
  authorId: uuid("author_id").notNull(),
  content: text("content").notNull(),
  status: contentStatusEnum("status").default("visible").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
}, (table) => ({
  postCreatedIdx: index("comments_post_created_idx").on(table.postId, table.createdAt),
}));

export type Profile = typeof profiles.$inferSelect;
export type Post = typeof posts.$inferSelect;
export type NewPost = typeof posts.$inferInsert;
export type Comment = typeof comments.$inferSelect;
export type NewComment = typeof comments.$inferInsert;
