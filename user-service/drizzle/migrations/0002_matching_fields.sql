ALTER TYPE "public"."role" ADD VALUE IF NOT EXISTS 'peer_mentor';
ALTER TYPE "public"."role" ADD VALUE IF NOT EXISTS 'admin';

DO $$ BEGIN
  CREATE TYPE "public"."program_type" AS ENUM('undergraduate', 'postgraduate', 'phd');
EXCEPTION WHEN duplicate_object THEN null;
END $$;

ALTER TABLE "profiles" RENAME COLUMN "nationality" TO "home_country";
ALTER TABLE "profiles" RENAME COLUMN "university" TO "host_university";

ALTER TABLE "profiles"
  ADD COLUMN IF NOT EXISTS "display_name" varchar(100),
  ADD COLUMN IF NOT EXISTS "program_type" "program_type",
  ADD COLUMN IF NOT EXISTS "arrival_year" integer,
  ADD COLUMN IF NOT EXISTS "is_available_as_mentor" boolean DEFAULT false NOT NULL;
