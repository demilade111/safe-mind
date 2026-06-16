import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL!);

export async function get(key: string): Promise<string | null> {
  return redis.get(key);
}

export async function set(key: string, value: string, ttlSeconds: number): Promise<void> {
  await redis.set(key, value, "EX", ttlSeconds);
}

export async function del(key: string): Promise<void> {
  await redis.del(key);
}
