import { describe, it, expect } from "vitest";
import {
  escapeCsvCell,
  verifyDodoWebhookSignature,
} from "@/modules/billing/dodopayments";

async function signStandardWebhook(
  id: string,
  timestamp: string,
  body: string,
  secret: string
): Promise<string> {
  const keyBytes = new TextEncoder().encode(secret);
  const key = await crypto.subtle.importKey(
    "raw",
    keyBytes,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(`${id}.${timestamp}.${body}`)
  );
  return `v1,${btoa(String.fromCharCode(...new Uint8Array(sig)))}`;
}

describe("Phase 4: Beacons Monetization, Dodo Webhooks & CSV Safety", () => {
  it("verifies valid Dodo Payments Standard Webhook signatures and rejects tampering", async () => {
    const secret = "test-webhook-secret-key";
    const id = "msg_12345";
    const ts = String(Math.floor(Date.now() / 1000));
    const body = JSON.stringify({
      type: "payment.succeeded",
      data: { payment_id: "pay_1", metadata: { order_id: "ord_1" } },
    });

    const sig = await signStandardWebhook(id, ts, body, secret);

    expect(
      await verifyDodoWebhookSignature(
        body,
        { webhookId: id, webhookTimestamp: ts, webhookSignature: sig },
        secret
      )
    ).toBe(true);

    // Tampered payload fails
    expect(
      await verifyDodoWebhookSignature(
        body.replace("ord_1", "ord_evil"),
        { webhookId: id, webhookTimestamp: ts, webhookSignature: sig },
        secret
      )
    ).toBe(false);

    // Expired timestamp fails
    expect(
      await verifyDodoWebhookSignature(
        body,
        {
          webhookId: id,
          webhookTimestamp: String(Math.floor(Date.now() / 1000) - 600),
          webhookSignature: sig,
        },
        secret
      )
    ).toBe(false);
  });

  it("escapes CSV cells per RFC-4180 and neutralizes formula injection", () => {
    expect(escapeCsvCell("alex@example.com")).toBe("alex@example.com");
    expect(escapeCsvCell('Hello, "World"')).toBe('"Hello, ""World"""');
    expect(escapeCsvCell("=SUM(A1:A10)")).toBe("'=SUM(A1:A10)");
    expect(escapeCsvCell("+cmd|' /C calc'!A0")).toBe("'+cmd|' /C calc'!A0");
    expect(escapeCsvCell("@evil")).toBe("'@evil");
  });
});
