DO $$ BEGIN
  CREATE TYPE "public"."match_status" AS ENUM('pending', 'accepted', 'skipped', 'ended');
EXCEPTION WHEN duplicate_object THEN null;
END $$;

CREATE TABLE IF NOT EXISTS "matches" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "student_id" uuid NOT NULL,
  "mentor_id" uuid NOT NULL,
  "match_score" decimal(5,4) NOT NULL,
  "status" "match_status" DEFAULT 'pending' NOT NULL,
  "matched_at" timestamp with time zone DEFAULT now() NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);
