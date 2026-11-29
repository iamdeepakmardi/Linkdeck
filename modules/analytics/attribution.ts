/**
 * Privacy-preserving analytics attribution and aggregation utilities.
 */

export function parseReferrerDomain(referrer?: string | null): string | null {
  if (!referrer) return null;
  try {
    const parsed = new URL(referrer);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
    return host || null;
  } catch {
    return null;
  }
}

export function detectDeviceType(userAgent?: string | null): "mobile" | "tablet" | "desktop" {
  if (!userAgent) return "desktop";
  const ua = userAgent.toLowerCase();
  if (/ipad|tablet|playbook|silk|(android(?!.*mobile))/.test(ua)) {
    return "tablet";
  }
  if (/mobile|iphone|ipod|android.*mobile|blackberry|iemobile|opera mini/.test(ua)) {
    return "mobile";
  }
  return "desktop";
}

export function extractUtmParams(urlStr: string): {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
} {
  try {
    const u = new URL(urlStr);
    const utm_source = u.searchParams.get("utm_source")?.trim().slice(0, 64) || undefined;
    const utm_medium = u.searchParams.get("utm_medium")?.trim().slice(0, 64) || undefined;
    const utm_campaign = u.searchParams.get("utm_campaign")?.trim().slice(0, 128) || undefined;
    return { utm_source, utm_medium, utm_campaign };
  } catch {
    return {};
  }
}

export interface AnalyticsEventRecord {
  widget_id: string | null;
  event_type: string;
  visitor_identifier: string | null;
  target_url: string | null;
  item_label: string | null;
  referrer_domain: string | null;
  utm_source: string | null;
  country: string | null;
  device_type: string | null;
  created_at: Date;
}

export interface BreakdownRow {
  label: string;
  count: number;
}

export function topBreakdown(
  values: Array<string | null | undefined>,
  fallbackLabel = "Direct / Unknown",
  limit = 6
): BreakdownRow[] {
  const counts = new Map<string, number>();
  for (const raw of values) {
    const key = raw && raw.trim() ? raw.trim() : fallbackLabel;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}
