/**
 * Dodo Payments checkout, Standard Webhooks signature verification, and CSV export helpers.
 */

import { constantTimeEqual } from "@/modules/widgets/lifecycle";

export interface DodoCheckoutInput {
  orderId: string;
  title: string;
  amountCents: number;
  currency: string;
  buyerEmail: string;
  buyerName?: string;
  dodoProductId?: string | null;
  returnUrl: string;
}

export interface DodoCheckoutResult {
  mode: "dodo" | "fallback";
  checkoutUrl?: string;
  sessionId?: string;
  error?: string;
}

/**
 * Verifies Standard Webhooks HMAC-SHA256 signature used by Dodo Payments.
 * Supports `webhook-id`, `webhook-timestamp`, and `webhook-signature` (v1,<base64>).
 */
export async function verifyDodoWebhookSignature(
  rawBody: string,
  headers: {
    webhookId?: string | null;
    webhookTimestamp?: string | null;
    webhookSignature?: string | null;
  },
  secret?: string
): Promise<boolean> {
  if (!secret || !headers.webhookId || !headers.webhookTimestamp || !headers.webhookSignature) {
    return false;
  }

  // Reject stale timestamps (> 5 min drift)
  const tsNum = Number(headers.webhookTimestamp);
  if (!Number.isFinite(tsNum)) return false;
  const ageSeconds = Math.abs(Date.now() / 1000 - tsNum);
  if (ageSeconds > 300) return false;

  const cleanSecret = secret.startsWith("whsec_") ? secret.slice(6) : secret;
  let keyBytes: Uint8Array;
  try {
    keyBytes = Uint8Array.from(atob(cleanSecret), (c) => c.charCodeAt(0));
  } catch {
    keyBytes = new TextEncoder().encode(cleanSecret);
  }

  const key = await crypto.subtle.importKey(
    "raw",
    keyBytes as BufferSource,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signedPayload = `${headers.webhookId}.${headers.webhookTimestamp}.${rawBody}`;
  const sigBuffer = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(signedPayload)
  );
  const expectedB64 = btoa(String.fromCharCode(...new Uint8Array(sigBuffer)));

  const signatures = headers.webhookSignature.split(" ").map((part) => {
    const [, sig] = part.split(",");
    return sig || part;
  });

  return signatures.some((candidate) => constantTimeEqual(candidate, expectedB64));
}

export async function createDodoCheckoutSession(
  input: DodoCheckoutInput,
  env: Record<string, string | undefined> = process.env
): Promise<DodoCheckoutResult> {
  const apiKey = env.DODO_PAYMENTS_API_KEY;
  if (!apiKey) {
    return { mode: "fallback" };
  }

  const baseUrl =
    env.DODO_PAYMENTS_ENVIRONMENT === "live_mode"
      ? "https://live.dodopayments.com"
      : "https://test.dodopayments.com";

  try {
    const productCart = input.dodoProductId
      ? [{ product_id: input.dodoProductId, quantity: 1 }]
      : [];

    if (productCart.length === 0) {
      // Without a pre-created Dodo product ID, fall back gracefully unless configured
      return { mode: "fallback" };
    }

    const res = await fetch(`${baseUrl}/checkouts`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        product_cart: productCart,
        customer: {
          email: input.buyerEmail,
          name: input.buyerName || input.buyerEmail.split("@")[0],
        },
        metadata: {
          order_id: input.orderId,
          title: input.title,
        },
        return_url: input.returnUrl,
      }),
    });

    if (!res.ok) {
      return { mode: "fallback", error: `Dodo HTTP ${res.status}` };
    }

    const data = (await res.json()) as {
      checkout_url?: string;
      session_id?: string;
    };
    if (!data.checkout_url) {
      return { mode: "fallback", error: "Missing checkout_url" };
    }

    return {
      mode: "dodo",
      checkoutUrl: data.checkout_url,
      sessionId: data.session_id,
    };
  } catch {
    return { mode: "fallback", error: "Dodo network error" };
  }
}

/**
 * Escapes a single cell value for RFC-4180 CSV export while preventing spreadsheet formula injection.
 */
export function escapeCsvCell(value: unknown): string {
  const raw = value === null || value === undefined ? "" : String(value);
  const formulaSafe = /^[=+\-@]/.test(raw) ? `'${raw}` : raw;
  const escaped = formulaSafe.replace(/"/g, '""');
  return /[",\n\r]/.test(escaped) ? `"${escaped}"` : escaped;
}
