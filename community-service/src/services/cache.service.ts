import Redis from "ioredis";
import { createLogger } from "@safe-mind/logger";

const log = createLogger("community-service");

const redis = new Redis(process.env.REDIS_URL!, {
  maxRetriesPerRequest: 1,
  enableOfflineQueue: false,
  lazyConnect: true,
});

let warned = false;
redis.on("error", () => {
  if (!warned) {
    log.error("redis unavailable — serving from database without cache");
    warned = true;
  }
});

redis.connect().catch(() => {});

export async function get(key: string): Promise<string | null> {
  try {
    return await redis.get(key);
  } catch {
    return null;
  }
}

export async function set(key: string, value: string, ttlSeconds: number): Promise<void> {
  try {
    await redis.set(key, value, "EX", ttlSeconds);
  } catch {
    /* cache write is best-effort */
  }
}

export async function del(key: string): Promise<void> {
  try {
    await redis.del(key);
  } catch {
    /* cache invalidation is best-effort; next read rebuilds */
  }
}
