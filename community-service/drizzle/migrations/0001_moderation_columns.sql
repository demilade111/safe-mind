DO $$ BEGIN
  CREATE TYPE "public"."content_status" AS ENUM('visible', 'hidden', 'pending');
EXCEPTION WHEN duplicate_object THEN null;
END $$;

ALTER TABLE "posts" ADD COLUMN IF NOT EXISTS "status" "content_status" DEFAULT 'visible' NOT NULL;
ALTER TABLE "posts" ADD COLUMN IF NOT EXISTS "crisis_detected" boolean DEFAULT false NOT NULL;
ALTER TABLE "comments" ADD COLUMN IF NOT EXISTS "status" "content_status" DEFAULT 'visible' NOT NULL;
