"use client";

import { useEffect } from "react";
import { extractUtmParams, parseReferrerDomain } from "@/modules/analytics/attribution";

interface AnalyticsBeaconProps {
  pageId: string;
}

function sendAnalyticsEvent(payload: Record<string, unknown>) {
  const body = JSON.stringify(payload);
  const blob = new Blob([body], { type: "application/json" });
  if (navigator.sendBeacon) {
    navigator.sendBeacon("/api/analytics", blob);
  } else {
    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {});
  }
}

export function AnalyticsBeacon({ pageId }: AnalyticsBeaconProps) {
  useEffect(() => {
    const utms = extractUtmParams(window.location.href);
    const referrerDomain = parseReferrerDomain(document.referrer);
    const currentHost = window.location.hostname.replace(/^www\./, "").toLowerCase();

    sendAnalyticsEvent({
      page_id: pageId,
      event_type: "view",
      referrer_domain:
        referrerDomain && referrerDomain !== currentHost ? referrerDomain : undefined,
      ...utms,
    });

    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("a");
      if (!target) return;

      const href = target.getAttribute("href");
      if (!href || href === "#" || href.startsWith("/")) return;

      const widgetContainer = target.closest("[data-widget-id]");
      const widgetId = widgetContainer?.getAttribute("data-widget-id") || null;
      const itemLabel =
        target.getAttribute("data-link-label") ||
        target.getAttribute("aria-label") ||
        target.textContent?.trim().slice(0, 120) ||
        undefined;

      sendAnalyticsEvent({
        page_id: pageId,
        widget_id: widgetId,
        event_type: "click",
        target_url: href.slice(0, 1024),
        item_label: itemLabel,
      });
    };

    window.addEventListener("click", handleClick, { passive: true });
    return () => {
      window.removeEventListener("click", handleClick);
    };
  }, [pageId]);

  return null;
}
