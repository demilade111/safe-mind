CREATE TABLE IF NOT EXISTS "checkins" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"mood_score" integer NOT NULL,
	"note" text,
	"checked_in_at" timestamp with time zone DEFAULT now() NOT NULL
);
