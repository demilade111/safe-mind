import {
  pgTable,
  pgEnum,
  uuid,
  varchar,
  text,
  decimal,
  timestamp,
  index,
} from "drizzle-orm/pg-core";

export const contentTypeEnum = pgEnum("mod_content_type", ["post", "comment"]);
export const categoryEnum = pgEnum("mod_category", ["safe", "spam", "harassment", "self_harm"]);
export const actionEnum = pgEnum("mod_action", ["allow", "auto_hidden", "crisis", "needs_review"]);
export const flagStatusEnum = pgEnum("mod_flag_status", ["pending", "resolved"]);

export const moderationFlags = pgTable("moderation_flags", {
  id: uuid("id").primaryKey().defaultRandom(),
  contentType: contentTypeEnum("content_type").notNull(),
  contentId: uuid("content_id").notNull(),
  authorId: uuid("author_id").notNull(),
  excerpt: text("excerpt").notNull(),
  category: categoryEnum("category").notNull(),
  confidence: decimal("confidence", { precision: 4, scale: 3 }).notNull(),
  action: actionEnum("action").notNull(),
  source: varchar("source", { length: 20 }).notNull(),
  status: flagStatusEnum("status").default("pending").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
}, (table) => ({
  statusIdx: index("mod_flags_status_idx").on(table.status, table.createdAt),
}));

export type ModerationFlag = typeof moderationFlags.$inferSelect;
export type NewModerationFlag = typeof moderationFlags.$inferInsert;
