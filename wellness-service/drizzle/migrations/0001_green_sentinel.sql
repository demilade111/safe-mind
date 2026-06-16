ALTER TABLE "checkins" ADD COLUMN IF NOT EXISTS "checkin_date" date DEFAULT CURRENT_DATE NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS "checkins_one_per_day_idx" ON "checkins" ("user_id", "checkin_date");
