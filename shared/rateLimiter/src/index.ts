import Redis from "ioredis";
import { Request, Response, NextFunction } from "express";
import { createLogger } from "@safe-mind/logger";

const log = createLogger("rate-limiter");

const redis = new Redis(process.env.REDIS_URL!, {
  maxRetriesPerRequest: 1,
  enableOfflineQueue: false,
  lazyConnect: true,
});

let warned = false;
redis.on("error", () => {
  if (!warned) {
    log.error("redis unavailable — rate limiting disabled");
    warned = true;
  }
});

redis.connect().catch(() => {});

function clientIp(req: Request): string {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length > 0) {
    return forwarded.split(",")[0].trim();
  }
  return req.socket.remoteAddress ?? "unknown";
}

type RateLimiterOptions = {
  windowSeconds: number;
  max: number;
  keyPrefix: string;
};

export function createRateLimiter({ windowSeconds, max, keyPrefix }: RateLimiterOptions) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const key = `ratelimit:${keyPrefix}:${clientIp(req)}`;

    try {
      const count = await redis.incr(key);
      if (count === 1) {
        await redis.expire(key, windowSeconds);
      }

      if (count > max) {
        res.status(429).json({ error: "Too many requests, please try again later" });
        return;
      }
    } catch {
      // fail open: if redis is unavailable, requests are not blocked
    }

    next();
  };
}
