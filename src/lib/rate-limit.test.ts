import { describe, expect, it } from "vitest";
import { createRateLimiter } from "./rate-limit";

describe("createRateLimiter", () => {
  it("allows up to the limit and then blocks within the window", () => {
    const limiter = createRateLimiter({ limit: 2, windowMs: 60_000 });
    const now = 1_000_000;
    expect(limiter.check("ip-a", now).allowed).toBe(true);
    expect(limiter.check("ip-a", now + 1).allowed).toBe(true);
    const blocked = limiter.check("ip-a", now + 2);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("tracks keys independently", () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 60_000 });
    expect(limiter.check("a", 0).allowed).toBe(true);
    expect(limiter.check("b", 0).allowed).toBe(true);
    expect(limiter.check("a", 0).allowed).toBe(false);
  });

  it("resets after the window has elapsed", () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 1_000 });
    expect(limiter.check("a", 0).allowed).toBe(true);
    expect(limiter.check("a", 500).allowed).toBe(false);
    expect(limiter.check("a", 1_001).allowed).toBe(true);
  });
});
