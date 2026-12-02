import Redis from "ioredis";
import { createLogger } from "@safe-mind/logger";

const log = createLogger("community-service");

const redis = new Redis(process.env.REDIS_URL ?? "redis://localhost:6379", {
  maxRetriesPerRequest: 1,
  enableOfflineQueue: false,
  lazyConnect: true,
});

let warned = false;
redis.on("error", () => {
  if (!warned) {
    log.warn("redis unavailable, serving from database without cache");
    warned = true;
  }
});
redis.on("ready", () => {
  warned = false;
});

redis.connect().catch(() => undefined);

export async function get(key: string): Promise<string | null> {
  try {
    return await redis.get(key);
  } catch {
    return null;
  }
}

export async function set(key: string, value: string, ttlSeconds: number): Promise<void> {
  await redis.set(key, value, "EX", ttlSeconds).catch(() => undefined);
}

export async function del(key: string): Promise<void> {
  await redis.del(key).catch(() => undefined);
}

export async function close(): Promise<void> {
  await redis.quit().catch(() => undefined);
}
