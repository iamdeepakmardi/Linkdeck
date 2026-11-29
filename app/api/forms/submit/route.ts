import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod";
import {
  checkSlidingWindowRateLimit,
  verifyTurnstileToken,
} from "@/modules/forms/security";

export const dynamic = "force-dynamic";

const submitFormSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Valid email required").max(255),
  company: z.string().trim().max(120).optional(),
  budget: z.string().trim().max(80).optional(),
  message: z.string().trim().min(1, "Message is required").max(2000),
  pageId: z.string().uuid("Invalid page ID"),
  widgetId: z.string().uuid("Invalid widget ID"),
  turnstileToken: z.string().optional(),
  _hp: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const json = await request.json().catch(() => null);
    const parsed = submitFormSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid submission data" },
        { status: 400 }
      );
    }

    const { name, email, company, budget, message, pageId, widgetId, turnstileToken, _hp } =
      parsed.data;

    // Server-side honeypot check
    if (_hp && _hp.trim() !== "") {
      return NextResponse.json(
        { ok: true, message: "Submission received successfully." },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    const clientIp =
      request.headers.get("cf-connecting-ip") ||
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "127.0.0.1";

    // Rate limit per IP + page
    const rateCheck = checkSlidingWindowRateLimit(
      `form:${pageId}:${clientIp}`,
      5,
      10 * 60 * 1000
    );
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a few minutes and try again." },
        {
          status: 429,
          headers: {
            "Retry-After": String(rateCheck.retryAfterSeconds ?? 60),
            "Cache-Control": "no-store",
          },
        }
      );
    }

    // Turnstile bot protection check (fails closed if secret key is configured)
    const turnstileCheck = await verifyTurnstileToken(turnstileToken, clientIp);
    if (!turnstileCheck.valid) {
      return NextResponse.json(
        { error: "Captcha verification failed. Please try again." },
        { status: 403 }
      );
    }

    // Verify page and widget existence
    const widget = await db.widget.findUnique({
      where: { id: widgetId },
      include: { page: true },
    });

    if (!widget || widget.page_id !== pageId || !widget.enabled) {
      return NextResponse.json(
        { error: "Contact form is not available." },
        { status: 404 }
      );
    }

    // Save submission to database
    await db.formSubmission.create({
      data: {
        page_id: pageId,
        widget_id: widgetId,
        form_data: {
          name,
          email,
          ...(company ? { company } : {}),
          ...(budget ? { budget } : {}),
          message,
        },
        status: "new",
      },
    });

    return NextResponse.json(
      { ok: true, message: "Submission received successfully." },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("[Form Submit Error]", error);
    return NextResponse.json(
      { error: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}
