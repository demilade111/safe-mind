CREATE SCHEMA IF NOT EXISTS drizzle;

CREATE TABLE IF NOT EXISTS drizzle."__drizzle_migrations" (
  id SERIAL PRIMARY KEY,
  hash text NOT NULL,
  created_at bigint
);

DO $$ BEGIN
  CREATE TYPE "public"."role" AS ENUM('student', 'peer_mentor', 'counselor', 'admin');
EXCEPTION WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE "public"."booking_status" AS ENUM('pending', 'confirmed', 'rejected', 'cancelled');
EXCEPTION WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE "public"."program_type" AS ENUM('undergraduate', 'postgraduate', 'phd');
EXCEPTION WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE "public"."match_status" AS ENUM('pending', 'accepted', 'skipped', 'ended');
EXCEPTION WHEN duplicate_object THEN null;
END $$;
