/**
 * Widget lifecycle helpers: scheduling windows, passcode/age gating, and constant-time comparison.
 */

export type WidgetGateType = "none" | "age18" | "passcode";

export interface WidgetScheduleInput {
  enabled: boolean;
  scheduled_start?: Date | string | null;
  scheduled_end?: Date | string | null;
}

export function isWidgetActiveAt(
  widget: WidgetScheduleInput,
  now: Date = new Date()
): boolean {
  if (!widget.enabled) return false;

  const nowMs = now.getTime();
  if (widget.scheduled_start) {
    const startMs = new Date(widget.scheduled_start).getTime();
    if (!Number.isNaN(startMs) && nowMs < startMs) {
      return false;
    }
  }

  if (widget.scheduled_end) {
    const endMs = new Date(widget.scheduled_end).getTime();
    if (!Number.isNaN(endMs) && nowMs > endMs) {
      return false;
    }
  }

  return true;
}

export function getScheduleStatus(
  widget: WidgetScheduleInput,
  now: Date = new Date()
): "active" | "hidden" | "scheduled" | "expired" {
  if (!widget.enabled) return "hidden";
  const nowMs = now.getTime();
  if (widget.scheduled_start) {
    const startMs = new Date(widget.scheduled_start).getTime();
    if (!Number.isNaN(startMs) && nowMs < startMs) return "scheduled";
  }
  if (widget.scheduled_end) {
    const endMs = new Date(widget.scheduled_end).getTime();
    if (!Number.isNaN(endMs) && nowMs > endMs) return "expired";
  }
  return "active";
}

export async function hashGatePasscode(passcode: string, widgetId: string): Promise<string> {
  const encoded = new TextEncoder().encode(`linkdeck-gate:${widgetId}:${passcode}`);
  const digest = await crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export async function verifyGatePasscode(
  passcode: string,
  widgetId: string,
  expectedHash: string
): Promise<boolean> {
  if (!passcode || !expectedHash) return false;
  const candidate = await hashGatePasscode(passcode, widgetId);
  return constantTimeEqual(candidate, expectedHash);
}
