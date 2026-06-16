DO $$ BEGIN
  CREATE TYPE "public"."mod_content_type" AS ENUM('post', 'comment');
EXCEPTION WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE "public"."mod_category" AS ENUM('safe', 'spam', 'harassment', 'self_harm');
EXCEPTION WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE "public"."mod_action" AS ENUM('allow', 'auto_hidden', 'crisis', 'needs_review');
EXCEPTION WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE "public"."mod_flag_status" AS ENUM('pending', 'resolved');
EXCEPTION WHEN duplicate_object THEN null;
END $$;

CREATE TABLE IF NOT EXISTS "moderation_flags" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "content_type" "mod_content_type" NOT NULL,
  "content_id" uuid NOT NULL,
  "author_id" uuid NOT NULL,
  "excerpt" text NOT NULL,
  "category" "mod_category" NOT NULL,
  "confidence" decimal(4,3) NOT NULL,
  "action" "mod_action" NOT NULL,
  "source" varchar(20) NOT NULL,
  "status" "mod_flag_status" DEFAULT 'pending' NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS "mod_flags_status_idx" ON "moderation_flags" ("status", "created_at");
