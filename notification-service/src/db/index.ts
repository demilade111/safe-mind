import { drizzle } from "drizzle-orm/node-postgres";
import { createPool, runMigrations as _runMigrations } from "@safe-mind/db";
import path from "path";
import * as schema from "./schema";

export const pool = createPool();
export const db = drizzle(pool, { schema });

export async function runMigrations(): Promise<void> {
  await _runMigrations(pool, db, path.join(__dirname, "../../drizzle/migrations"), "notification-service");
}
