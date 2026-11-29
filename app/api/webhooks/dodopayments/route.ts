import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyDodoWebhookSignature } from "@/modules/billing/dodopayments";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const rawBody = await request.text();
    const secret = process.env.DODO_PAYMENTS_WEBHOOK_KEY;

    const valid = await verifyDodoWebhookSignature(
      rawBody,
      {
        webhookId: request.headers.get("webhook-id"),
        webhookTimestamp: request.headers.get("webhook-timestamp"),
        webhookSignature: request.headers.get("webhook-signature"),
      },
      secret
    );

    if (!valid) {
      return NextResponse.json({ error: "Invalid webhook signature." }, { status: 401 });
    }

    const event = JSON.parse(rawBody) as {
      type?: string;
      data?: {
        payment_id?: string;
        metadata?: { order_id?: string };
      };
    };

    const orderId = event.data?.metadata?.order_id;
    const paymentId = event.data?.payment_id;

    if (!orderId) {
      return NextResponse.json({ ok: true, ignored: true });
    }

    if (event.type === "payment.succeeded") {
      const downloadToken = crypto.randomUUID().replace(/-/g, "");
      await db.order.update({
        where: { id: orderId },
        data: {
          status: "paid",
          provider_payment_id: paymentId || null,
          download_token: downloadToken,
        },
      });
    } else if (event.type === "payment.failed") {
      await db.order.update({
        where: { id: orderId },
        data: {
          status: "failed",
          provider_payment_id: paymentId || null,
        },
      });
    } else if (event.type === "refund.succeeded") {
      await db.order.update({
        where: { id: orderId },
        data: { status: "refunded" },
      });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[Dodo Webhook Error]", error);
    return NextResponse.json({ error: "Webhook processing error." }, { status: 500 });
  }
}
