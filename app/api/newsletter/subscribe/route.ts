import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import {
  checkSlidingWindowRateLimit,
  verifyTurnstileToken,
} from "@/modules/forms/security";

export const dynamic = "force-dynamic";

const subscribeSchema = z.object({
  email: z.string().trim().email("Valid email required").max(255).toLowerCase(),
  name: z.string().trim().max(120).optional(),
  pageId: z.string().uuid("Invalid page ID"),
  widgetId: z.string().uuid().optional(),
  turnstileToken: z.string().optional(),
  _hp: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const json = await request.json().catch(() => null);
    const parsed = subscribeSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid email address." },
        { status: 400 }
      );
    }

    const { email, name, pageId, widgetId, turnstileToken, _hp } = parsed.data;
    if (_hp && _hp.trim() !== "") {
      return NextResponse.json({ ok: true });
    }

    const clientIp =
      request.headers.get("cf-connecting-ip") ||
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "127.0.0.1";

    const rate = checkSlidingWindowRateLimit(
      `newsletter:${pageId}:${clientIp}`,
      8,
      10 * 60 * 1000
    );
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many signup attempts. Please try again later." },
        { status: 429 }
      );
    }

    const turnstile = await verifyTurnstileToken(turnstileToken, clientIp);
    if (!turnstile.valid) {
      return NextResponse.json(
        { error: "Captcha verification failed." },
        { status: 403 }
      );
    }

    const page = await db.page.findUnique({
      where: { id: pageId },
      select: { id: true, published: true },
    });
    if (!page || !page.published) {
      return NextResponse.json({ error: "Page not available." }, { status: 404 });
    }

    await db.newsletterSubscription.upsert({
      where: { page_id_email: { page_id: pageId, email } },
      update: {
        status: "subscribed",
        ...(name ? { name } : {}),
      },
      create: {
        page_id: pageId,
        widget_id: widgetId || null,
        email,
        name: name || null,
        status: "subscribed",
      },
    });

    return NextResponse.json(
      { ok: true, message: "Subscribed successfully!" },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("[Newsletter Subscribe Error]", error);
    return NextResponse.json(
      { error: "Could not complete subscription." },
      { status: 500 }
    );
  }
}
