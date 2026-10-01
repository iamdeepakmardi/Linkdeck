"use client";

import { useEffect } from "react";

interface AnalyticsBeaconProps {
  pageId: string;
}

export function AnalyticsBeacon({ pageId }: AnalyticsBeaconProps) {
  useEffect(() => {
    // 1. Ingest Page View Event
    const payload = JSON.stringify({
      page_id: pageId,
      event_type: "view",
    });

    if (navigator.sendBeacon) {
      navigator.sendBeacon("/api/analytics", payload);
    } else {
      fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    }

    // 2. Delegate Link Click Listener
    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("a");
      if (!target) return;

      const href = target.getAttribute("href");
      if (!href || href === "#" || href.startsWith("/")) return;

      const widgetContainer = target.closest("[data-widget-id]");
      const widgetId = widgetContainer?.getAttribute("data-widget-id") || null;

      const clickPayload = JSON.stringify({
        page_id: pageId,
        widget_id: widgetId,
        event_type: "click",
      });

      if (navigator.sendBeacon) {
        navigator.sendBeacon("/api/analytics", clickPayload);
      } else {
        fetch("/api/analytics", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: clickPayload,
          keepalive: true,
        }).catch(() => {});
      }
    };

    window.addEventListener("click", handleClick, { passive: true });
    return () => {
      window.removeEventListener("click", handleClick);
    };
  }, [pageId]);

  return null;
}
