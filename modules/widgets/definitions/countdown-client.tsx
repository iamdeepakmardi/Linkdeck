"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, Clock } from "lucide-react";
import type { WidgetEditorProps, WidgetRendererProps } from "../types";
import { sanitizePlainText, sanitizeUrl } from "../security";
import type { CountdownContent, CountdownSettings } from "./countdown";

export function CountdownEditor({
  content,
  settings,
  onChangeContent,
  onChangeSettings,
}: WidgetEditorProps<CountdownContent, CountdownSettings>) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Event / Launch Title
        </label>
        <input
          type="text"
          value={content.title}
          onChange={(e) => onChangeContent({ title: e.target.value })}
          placeholder="Next Drop Launching In"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Target Date &amp; Time
        </label>
        <input
          type="datetime-local"
          value={content.targetDate.slice(0, 16)}
          onChange={(e) =>
            onChangeContent({
              targetDate: e.target.value ? new Date(e.target.value).toISOString() : "",
            })
          }
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs font-mono text-foreground"
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <input
          type="text"
          value={content.ctaText || ""}
          onChange={(e) => onChangeContent({ ctaText: e.target.value })}
          placeholder="CTA Button Label"
          className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs text-foreground"
        />
        <input
          type="url"
          value={content.ctaUrl || ""}
          onChange={(e) => onChangeContent({ ctaUrl: e.target.value })}
          placeholder="https://..."
          className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs text-foreground"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Post-Countdown Message
        </label>
        <input
          type="text"
          value={content.expiredMessage || ""}
          onChange={(e) => onChangeContent({ expiredMessage: e.target.value })}
          placeholder="Live now!"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground"
        />
      </div>

      <label className="flex items-center gap-2 text-xs font-medium text-foreground pt-2 border-t border-border cursor-pointer">
        <input
          type="checkbox"
          checked={settings.showSeconds}
          onChange={(e) => onChangeSettings({ showSeconds: e.target.checked })}
        />
        <span>Display seconds counter</span>
      </label>
    </div>
  );
}

function getRemaining(targetIso: string, nowMs: number) {
  const diff = new Date(targetIso).getTime() - nowMs;
  if (Number.isNaN(diff) || diff <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSec = Math.floor(diff / 1000);
  return {
    expired: false,
    days: Math.floor(totalSec / 86400),
    hours: Math.floor((totalSec % 86400) / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
  };
}

export function CountdownRenderer({
  content,
  settings,
  isEditorPreview,
}: WidgetRendererProps<CountdownContent, CountdownSettings>) {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const timeLeft = getRemaining(content.targetDate, nowMs);
  const safeCtaUrl = sanitizeUrl(content.ctaUrl);
  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hrs", value: timeLeft.hours },
    { label: "Min", value: timeLeft.minutes },
    ...(settings.showSeconds ? [{ label: "Sec", value: timeLeft.seconds }] : []),
  ];

  return (
    <div className="w-full rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg-subtle p-5 text-center space-y-4">
      <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-theme-text-muted">
        <Clock className="h-3.5 w-3.5 text-theme-accent" />
        <span>{sanitizePlainText(content.title)}</span>
      </div>

      {timeLeft.expired ? (
        <div className="text-lg font-display text-theme-text">
          {sanitizePlainText(content.expiredMessage) || "Now Live!"}
        </div>
      ) : (
        <div className={`grid ${settings.showSeconds ? "grid-cols-4" : "grid-cols-3"} gap-2 max-w-sm mx-auto`}>
          {units.map((u) => (
            <div
              key={u.label}
              className="rounded-lg border border-theme-border bg-theme-bg py-2.5 px-2"
            >
              <div className="text-xl sm:text-2xl font-mono font-bold tabular-nums text-theme-text">
                {String(u.value).padStart(2, "0")}
              </div>
              <div className="text-[10px] font-mono uppercase text-theme-text-muted mt-0.5">
                {u.label}
              </div>
            </div>
          ))}
        </div>
      )}

      {content.ctaText && safeCtaUrl !== "#" && (
        isEditorPreview ? (
          <div className="inline-flex items-center gap-1.5 rounded-lg bg-theme-text px-4 py-2 text-xs font-semibold text-theme-bg">
            <span>{sanitizePlainText(content.ctaText)}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </div>
        ) : (
          <a
            href={safeCtaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-theme-text px-4 py-2 text-xs font-semibold text-theme-bg hover:opacity-90 transition"
          >
            <span>{sanitizePlainText(content.ctaText)}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        )
      )}
    </div>
  );
}
