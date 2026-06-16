import { Pool } from "pg";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { createLogger } from "@safe-mind/logger";

export function createPool(): Pool {
  return new Pool({ connectionString: process.env.DATABASE_URL });
}

export async function runMigrations(
  pool: Pool,
  db: any,
  migrationsFolder: string,
  serviceName: string
): Promise<void> {
  const log = createLogger(serviceName);
  await pool.query("SELECT 1");
  log.info("database connected");
  const migrationsTable = `__drizzle_migrations_${serviceName.replace(/-/g, "_")}`;
  await migrate(db, { migrationsFolder, migrationsTable, migrationsSchema: "drizzle" });
  log.info("migrations complete");
}

export async function withRetry<T>(
  fn: () => Promise<T>,
  retries = 5,
  delayMs = 3000
): Promise<T> {
  const log = createLogger("db");
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt === retries) throw err;
      log.warn(`connection attempt ${attempt} failed, retrying in ${delayMs}ms...`);
      await new Promise((res) => setTimeout(res, delayMs));
    }
  }
  throw new Error("unreachable");
}
