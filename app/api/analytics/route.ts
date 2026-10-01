import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod";

export const dynamic = "force-dynamic";

const analyticsPayloadSchema = z.object({
  page_id: z.string().uuid(),
  widget_id: z.string().uuid().optional().nullable(),
  event_type: z.enum(["view", "click"]).default("view"),
});

/**
 * Creates a rotating, privacy-preserving daily hash for unique visitor estimation without storing raw IPs (§13).
 */
async function generateVisitorHash(
  ip: string,
  userAgent: string
): Promise<string> {
  const dateStr = new Date().toISOString().slice(0, 10);
  const data = new TextEncoder().encode(`${ip}_${userAgent}_${dateStr}`);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, 32);
}

export async function POST(request: Request) {
  try {
    // Respect Do-Not-Track and Global Privacy Control headers
    const dnt = request.headers.get("do-not-track");
    const gpc = request.headers.get("sec-gpc");
    if (dnt === "1" || gpc === "1") {
      return NextResponse.json({ ok: true, dnt: true }, { headers: { "Cache-Control": "no-store" } });
    }

    let json: unknown = null;
    try {
      json = await request.json();
    } catch {
      try {
        const text = await request.text();
        json = JSON.parse(text);
      } catch {
        json = null;
      }
    }
    const validation = analyticsPayloadSchema.safeParse(json);

    if (!validation.success) {
      return NextResponse.json({ error: "Invalid analytics payload" }, { status: 400 });
    }

    const { page_id, widget_id, event_type } = validation.data;

    const ip =
      request.headers.get("cf-connecting-ip") ||
      request.headers.get("x-forwarded-for")?.split(",")[0] ||
      "127.0.0.1";
    const userAgent = request.headers.get("user-agent") || "";

    const visitorIdentifier = await generateVisitorHash(ip, userAgent);

    // Write to PostgreSQL
    await db.analyticsEvent.create({
      data: {
        page_id,
        widget_id: widget_id || null,
        event_type,
        visitor_identifier: visitorIdentifier,
      },
    });

    return NextResponse.json(
      { ok: true },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      }
    );
  } catch (error) {
    // Never fail loudly or block visitors
    console.error("[Analytics Ingest Error]", error);
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
