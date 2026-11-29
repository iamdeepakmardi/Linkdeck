import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { isWidgetActiveAt, verifyGatePasscode } from "@/modules/widgets/lifecycle";
import { validateWidgetContent, validateWidgetSettings } from "@/modules/widgets/registry";
import { checkSlidingWindowRateLimit } from "@/modules/forms/security";

export const dynamic = "force-dynamic";

const unlockSchema = z.object({
  widgetId: z.string().uuid(),
  passcode: z.string().min(1).max(64),
});

export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const parsed = unlockSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid unlock request." }, { status: 400 });
  }

  const { widgetId, passcode } = parsed.data;
  const ip =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "127.0.0.1";

  const rate = checkSlidingWindowRateLimit(`unlock:${widgetId}:${ip}`, 10, 5 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many unlock attempts. Please wait a few minutes." },
      { status: 429 }
    );
  }

  const widget = await db.widget.findUnique({
    where: { id: widgetId },
    include: { page: { select: { published: true } } },
  });

  if (!widget || !widget.page.published || !isWidgetActiveAt(widget)) {
    return NextResponse.json({ error: "Widget not available." }, { status: 404 });
  }

  const settings = (widget.settings as Record<string, unknown>) || {};
  const expectedHash = typeof settings._gatePasscodeHash === "string" ? settings._gatePasscodeHash : "";

  const ok = await verifyGatePasscode(passcode, widget.id, expectedHash);
  if (!ok) {
    return NextResponse.json({ error: "Incorrect passcode." }, { status: 403 });
  }

  const cleanSettings = validateWidgetSettings(widget.type, widget.settings);
  const cleanContent = validateWidgetContent(
    widget.type,
    widget.content,
    widget.schema_version
  );

  return NextResponse.json({
    ok: true,
    type: widget.type,
    content: cleanContent,
    settings: cleanSettings,
  });
}
