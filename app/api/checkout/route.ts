import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { createDodoCheckoutSession } from "@/modules/billing/dodopayments";
import { sanitizeUrl } from "@/modules/widgets/security";
import { checkSlidingWindowRateLimit } from "@/modules/forms/security";

export const dynamic = "force-dynamic";

const checkoutRequestSchema = z.object({
  pageId: z.string().uuid(),
  widgetId: z.string().uuid().optional(),
  productType: z.enum(["tip", "digital"]),
  title: z.string().trim().min(1).max(160),
  amountCents: z.number().int().min(100).max(500_000),
  currency: z.string().trim().min(3).max(8).default("USD"),
  buyerEmail: z.string().trim().email(),
  buyerName: z.string().trim().max(120).optional(),
  note: z.string().trim().max(500).optional(),
  dodoProductId: z.string().trim().max(128).optional(),
  fallbackUrl: z.string().trim().optional(),
});

export async function POST(request: Request) {
  try {
    const json = await request.json().catch(() => null);
    const parsed = checkoutRequestSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid checkout payload." },
        { status: 400 }
      );
    }

    const ip =
      request.headers.get("cf-connecting-ip") ||
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "127.0.0.1";

    const rate = checkSlidingWindowRateLimit(`checkout:${ip}`, 10, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json({ error: "Rate limit exceeded." }, { status: 429 });
    }

    const data = parsed.data;
    const page = await db.page.findUnique({
      where: { id: data.pageId },
      select: { id: true, username: true, published: true },
    });
    if (!page || !page.published) {
      return NextResponse.json({ error: "Creator page unavailable." }, { status: 404 });
    }

    const order = await db.order.create({
      data: {
        page_id: page.id,
        buyer_email: data.buyerEmail.toLowerCase(),
        buyer_name: data.buyerName || null,
        note: data.note || null,
        amount_cents: data.amountCents,
        currency: data.currency.toUpperCase(),
        status: "pending",
      },
    });

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://linkdeck.dev";
    const dodoResult = await createDodoCheckoutSession({
      orderId: order.id,
      title: data.title,
      amountCents: data.amountCents,
      currency: data.currency,
      buyerEmail: data.buyerEmail,
      buyerName: data.buyerName,
      dodoProductId: data.dodoProductId,
      returnUrl: `${appUrl}/${page.username}?checkout=success&order=${order.id}`,
    });

    if (dodoResult.mode === "dodo" && dodoResult.checkoutUrl) {
      return NextResponse.json({
        ok: true,
        mode: "dodo",
        checkoutUrl: dodoResult.checkoutUrl,
        orderId: order.id,
      });
    }

    const safeFallback = sanitizeUrl(data.fallbackUrl);
    return NextResponse.json({
      ok: true,
      mode: "fallback",
      checkoutUrl: safeFallback !== "#" ? safeFallback : null,
      orderId: order.id,
      message:
        safeFallback !== "#"
          ? "Redirecting to creator payment link."
          : "Order recorded. Creator has been notified.",
    });
  } catch (error) {
    console.error("[Checkout Error]", error);
    return NextResponse.json(
      { error: "Unable to initiate checkout." },
      { status: 500 }
    );
  }
}
