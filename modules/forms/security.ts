/**
 * Security & spam defense utilities for public form and newsletter submissions.
 */

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds?: number;
}

// Sliding-window in-memory limiter (per isolate) paired with optional DB check.
const windowStore = new Map<string, number[]>();

export function checkSlidingWindowRateLimit(
  key: string,
  maxRequests = 5,
  windowMs = 10 * 60 * 1000,
  now = Date.now()
): RateLimitResult {
  const cutoff = now - windowMs;
  const timestamps = (windowStore.get(key) || []).filter((ts) => ts > cutoff);

  if (timestamps.length >= maxRequests) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    windowStore.set(key, timestamps);
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  timestamps.push(now);
  windowStore.set(key, timestamps);
  return { allowed: true, remaining: maxRequests - timestamps.length };
}

export function resetRateLimitStore(): void {
  windowStore.clear();
}

export async function verifyTurnstileToken(
  token?: string,
  remoteIp?: string,
  env: Record<string, string | undefined> = process.env
): Promise<{ valid: boolean; reason?: string }> {
  const secretKey =
    env.TURNSTILE_SECRET_KEY || env.CLOUDFLARE_TURNSTILE_SECRET_KEY;

  // When no secret key is configured (e.g., local dev without Turnstile), allow through.
  if (!secretKey) {
    return { valid: true };
  }

  // Fail closed when a secret key IS configured but the client omitted the token.
  if (!token || token.trim() === "") {
    return { valid: false, reason: "Missing Turnstile verification token." };
  }

  try {
    const formData = new URLSearchParams();
    formData.append("secret", secretKey);
    formData.append("response", token);
    if (remoteIp) formData.append("remoteip", remoteIp);

    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: formData,
      }
    );

    if (!res.ok) {
      return { valid: false, reason: `Turnstile upstream HTTP ${res.status}` };
    }

    const outcome = (await res.json()) as { success?: boolean };
    return outcome.success
      ? { valid: true }
      : { valid: false, reason: "Turnstile verification rejected." };
  } catch {
    return { valid: false, reason: "Turnstile verification network error." };
  }
}
