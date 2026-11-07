/**
 * Fixed-window rate limiter kept in memory.
 *
 * Limitation: each server instance has its own counter, so serverless
 * deployments with many instances allow more requests in aggregate. Swap in a
 * shared store (for example Upstash Redis, as used in RayneOps-Web) before
 * relying on this for abuse prevention at scale. See ENVIRONMENT.md.
 */
interface Bucket {
  count: number;
  resetAt: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export function createRateLimiter(options: { limit: number; windowMs: number; maxKeys?: number }) {
  const buckets = new Map<string, Bucket>();
  const maxKeys = options.maxKeys ?? 10_000;

  return {
    check(key: string, now: number = Date.now()): RateLimitResult {
      if (buckets.size > maxKeys) {
        for (const [bucketKey, bucket] of buckets) {
          if (bucket.resetAt <= now) buckets.delete(bucketKey);
        }
      }

      const current = buckets.get(key);
      if (!current || current.resetAt <= now) {
        buckets.set(key, { count: 1, resetAt: now + options.windowMs });
        return { allowed: true, remaining: options.limit - 1, retryAfterSeconds: 0 };
      }

      if (current.count >= options.limit) {
        return {
          allowed: false,
          remaining: 0,
          retryAfterSeconds: Math.ceil((current.resetAt - now) / 1000),
        };
      }

      current.count += 1;
      return { allowed: true, remaining: options.limit - current.count, retryAfterSeconds: 0 };
    },
    reset() {
      buckets.clear();
    },
  };
}
