import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod";

export const dynamic = "force-dynamic";

const submitFormSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Valid email required").max(255),
  message: z.string().trim().min(1, "Message is required").max(2000),
  pageId: z.string().uuid("Invalid page ID"),
  widgetId: z.string().uuid("Invalid widget ID"),
  turnstileToken: z.string().optional(),
});

/**
 * Validates Cloudflare Turnstile token if configured in environment.
 */
async function verifyTurnstile(token?: string, remoteIp?: string): Promise<boolean> {
  const secretKey = process.env.CLOUDFLARE_TURNSTILE_SECRET_KEY;
  if (!secretKey || !token) {
    // If turnstile secret is not set in development, bypass
    return true;
  }

  try {
    const formData = new URLSearchParams();
    formData.append("secret", secretKey);
    formData.append("response", token);
    if (remoteIp) formData.append("remoteip", remoteIp);

    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: formData,
    });
    const outcome = (await res.json()) as { success: boolean };
    return outcome.success;
  } catch {
    return false;
  }
}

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

    const { name, email, message, pageId, widgetId, turnstileToken } = parsed.data;

    // Turnstile bot protection check
    const clientIp =
      request.headers.get("cf-connecting-ip") ||
      request.headers.get("x-forwarded-for")?.split(",")[0] ||
      "127.0.0.1";

    const isHuman = await verifyTurnstile(turnstileToken, clientIp);
    if (!isHuman) {
      return NextResponse.json({ error: "Captcha verification failed. Please try again." }, { status: 403 });
    }

    // Verify page and widget existence
    const widget = await db.widget.findUnique({
      where: { id: widgetId },
      include: { page: true },
    });

    if (!widget || widget.page_id !== pageId || !widget.enabled) {
      return NextResponse.json({ error: "Contact form is not available." }, { status: 404 });
    }

    // Save submission to database
    await db.formSubmission.create({
      data: {
        page_id: pageId,
        widget_id: widgetId,
        form_data: {
          name,
          email,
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
