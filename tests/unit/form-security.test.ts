import { describe, it, expect, beforeEach } from "vitest";
import {
  checkSlidingWindowRateLimit,
  resetRateLimitStore,
  verifyTurnstileToken,
} from "@/modules/forms/security";

describe("Form Security: Rate Limiting & Turnstile", () => {
  beforeEach(() => {
    resetRateLimitStore();
  });

  it("allows requests within the sliding window and blocks once exceeded", () => {
    const key = "form:page-1:1.2.3.4";
    const t0 = 1_000_000;

    for (let i = 0; i < 5; i++) {
      const res = checkSlidingWindowRateLimit(key, 5, 60_000, t0 + i * 100);
      expect(res.allowed).toBe(true);
      expect(res.remaining).toBe(4 - i);
    }

    const blocked = checkSlidingWindowRateLimit(key, 5, 60_000, t0 + 1000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);

    // After window expires, requests are allowed again
    const afterWindow = checkSlidingWindowRateLimit(key, 5, 60_000, t0 + 61_000);
    expect(afterWindow.allowed).toBe(true);
  });

  it("bypasses Turnstile only when no secret key is configured", async () => {
    const res = await verifyTurnstileToken(undefined, "127.0.0.1", {});
    expect(res.valid).toBe(true);
  });

  it("fails closed when Turnstile secret is set but token is missing", async () => {
    const res = await verifyTurnstileToken(undefined, "127.0.0.1", {
      TURNSTILE_SECRET_KEY: "secret-test-key",
    });
    expect(res.valid).toBe(false);
    expect(res.reason).toMatch(/Missing/i);

    const resAlt = await verifyTurnstileToken("", "127.0.0.1", {
      CLOUDFLARE_TURNSTILE_SECRET_KEY: "secret-test-key",
    });
    expect(resAlt.valid).toBe(false);
  });
});
