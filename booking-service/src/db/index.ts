import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Pool } from "pg";
import path from "path";
import * as schema from "./schema";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const db = drizzle(pool, { schema });

export async function runMigrations(): Promise<void> {
  const migrationsFolder = path.join(__dirname, "../../drizzle/migrations");
  await migrate(db, { migrationsFolder });
  console.log("[booking-service] migrations complete");
}
