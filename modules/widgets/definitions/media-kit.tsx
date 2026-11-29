import React from "react";
import { z } from "zod";
import { Award, Plus, Trash2, Users } from "lucide-react";
import type { WidgetDefinition, WidgetEditorProps, WidgetRendererProps } from "../types";
import { sanitizePlainText, sanitizeUrl } from "../security";

const metricSchema = z.object({
  id: z.string(),
  platform: z.string().trim().min(1).max(32),
  value: z.string().trim().min(1).max(24),
  label: z.string().trim().max(40).optional(),
});

const sponsorRateSchema = z.object({
  id: z.string(),
  packageName: z.string().trim().min(1).max(60),
  rate: z.string().trim().min(1).max(32),
});

export const mediaKitContentSchema = z.object({
  heading: z.string().trim().min(1).max(80),
  summary: z.string().trim().max(240).optional(),
  metrics: z.array(metricSchema).min(1).max(6),
  rates: z.array(sponsorRateSchema).default([]),
  contactEmail: z.string().trim().optional(),
  ctaText: z.string().trim().max(40).default("Request Media Kit"),
});

export const mediaKitSettingsSchema = z.object({
  showRates: z.boolean().default(true),
});

export type MediaKitContent = z.infer<typeof mediaKitContentSchema>;
export type MediaKitSettings = z.infer<typeof mediaKitSettingsSchema>;

function MediaKitEditor({
  content,
  settings,
  onChangeContent,
  onChangeSettings,
}: WidgetEditorProps<MediaKitContent, MediaKitSettings>) {
  const addMetric = () => {
    if (content.metrics.length >= 6) return;
    onChangeContent({
      metrics: [
        ...content.metrics,
        {
          id: Math.random().toString(36).slice(2, 8),
          platform: "Newsletter",
          value: "12.4k",
          label: "48% Open Rate",
        },
      ],
    });
  };

  const addRate = () => {
    onChangeContent({
      rates: [
        ...content.rates,
        {
          id: Math.random().toString(36).slice(2, 8),
          packageName: "Dedicated Integration",
          rate: "$1,500",
        },
      ],
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Heading
        </label>
        <input
          type="text"
          value={content.heading}
          onChange={(e) => onChangeContent({ heading: e.target.value })}
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Audience Summary
        </label>
        <textarea
          rows={2}
          value={content.summary || ""}
          onChange={(e) => onChangeContent({ summary: e.target.value })}
          className="w-full rounded-lg border border-border bg-background px-3 py-1.5 text-xs text-foreground resize-none"
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-theme-text-muted">
            Audience Metrics ({content.metrics.length})
          </span>
          <button type="button" onClick={addMetric} className="inline-flex items-center gap-1 text-xs font-semibold">
            <Plus className="h-3 w-3" /> Add
          </button>
        </div>

        {content.metrics.map((m, idx) => (
          <div key={m.id} className="grid grid-cols-3 gap-1.5 items-center">
            <input
              type="text"
              value={m.platform}
              onChange={(e) =>
                onChangeContent({
                  metrics: content.metrics.map((x, i) => (i === idx ? { ...x, platform: e.target.value } : x)),
                })
              }
              placeholder="Platform"
              className="rounded border border-border bg-background px-2 py-1 text-xs"
            />
            <input
              type="text"
              value={m.value}
              onChange={(e) =>
                onChangeContent({
                  metrics: content.metrics.map((x, i) => (i === idx ? { ...x, value: e.target.value } : x)),
                })
              }
              placeholder="45k"
              className="rounded border border-border bg-background px-2 py-1 text-xs font-mono"
            />
            <div className="flex items-center gap-1">
              <input
                type="text"
                value={m.label || ""}
                onChange={(e) =>
                  onChangeContent({
                    metrics: content.metrics.map((x, i) => (i === idx ? { ...x, label: e.target.value } : x)),
                  })
                }
                placeholder="Sublabel"
                className="w-full rounded border border-border bg-background px-2 py-1 text-xs"
              />
              {content.metrics.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    onChangeContent({ metrics: content.metrics.filter((_, i) => i !== idx) })
                  }
                  className="text-theme-text-muted hover:text-red-500 p-0.5"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-2 pt-2 border-t border-border">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-theme-text-muted">
            Sponsorship Rates ({content.rates.length})
          </span>
          <button type="button" onClick={addRate} className="inline-flex items-center gap-1 text-xs font-semibold">
            <Plus className="h-3 w-3" /> Add rate
          </button>
        </div>

        {content.rates.map((r, idx) => (
          <div key={r.id} className="flex items-center gap-1.5">
            <input
              type="text"
              value={r.packageName}
              onChange={(e) =>
                onChangeContent({
                  rates: content.rates.map((x, i) => (i === idx ? { ...x, packageName: e.target.value } : x)),
                })
              }
              className="flex-1 rounded border border-border bg-background px-2 py-1 text-xs"
            />
            <input
              type="text"
              value={r.rate}
              onChange={(e) =>
                onChangeContent({
                  rates: content.rates.map((x, i) => (i === idx ? { ...x, rate: e.target.value } : x)),
                })
              }
              className="w-20 rounded border border-border bg-background px-2 py-1 text-xs font-mono"
            />
            <button
              type="button"
              onClick={() => onChangeContent({ rates: content.rates.filter((_, i) => i !== idx) })}
              className="text-theme-text-muted hover:text-red-500 p-0.5"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2">
        <input
          type="email"
          value={content.contactEmail || ""}
          onChange={(e) => onChangeContent({ contactEmail: e.target.value })}
          placeholder="sponsors@domain.com"
          className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs"
        />
        <input
          type="text"
          value={content.ctaText}
          onChange={(e) => onChangeContent({ ctaText: e.target.value })}
          placeholder="CTA Label"
          className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs"
        />
      </div>

      <label className="flex items-center gap-2 text-xs font-medium cursor-pointer">
        <input
          type="checkbox"
          checked={settings.showRates}
          onChange={(e) => onChangeSettings({ showRates: e.target.checked })}
        />
        <span>Display sponsorship rate card</span>
      </label>
    </div>
  );
}

function MediaKitRenderer({
  content,
  settings,
  isEditorPreview,
}: WidgetRendererProps<MediaKitContent, MediaKitSettings>) {
  const mailHref = content.contactEmail
    ? sanitizeUrl(`mailto:${content.contactEmail}?subject=${encodeURIComponent("Sponsorship Inquiry")}`)
    : "#";

  return (
    <div className="w-full rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg p-5 space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-theme-accent mb-1">
            <Users className="h-3.5 w-3.5" />
            <span>Creator Media Kit</span>
          </div>
          <h3 className="text-base font-semibold text-theme-text">
            {sanitizePlainText(content.heading)}
          </h3>
          {content.summary && (
            <p className="text-xs text-theme-text-muted mt-1 leading-relaxed">
              {sanitizePlainText(content.summary)}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {content.metrics.map((m) => (
          <div
            key={m.id}
            className="rounded-xl border border-theme-border bg-theme-bg-subtle p-3 text-left"
          >
            <div className="text-[10px] font-mono uppercase text-theme-text-muted">
              {sanitizePlainText(m.platform)}
            </div>
            <div className="text-lg font-mono font-bold text-theme-text mt-0.5">
              {sanitizePlainText(m.value)}
            </div>
            {m.label && (
              <div className="text-[11px] text-theme-text-muted mt-0.5 truncate">
                {sanitizePlainText(m.label)}
              </div>
            )}
          </div>
        ))}
      </div>

      {settings.showRates && content.rates.length > 0 && (
        <div className="border-t border-theme-border pt-3 space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-wider text-theme-text-muted">
            Brand Partnership Packages
          </div>
          <div className="divide-y divide-theme-border/60">
            {content.rates.map((r) => (
              <div key={r.id} className="py-2 flex items-center justify-between text-xs">
                <span className="font-medium text-theme-text">{sanitizePlainText(r.packageName)}</span>
                <span className="font-mono font-semibold text-theme-accent">{sanitizePlainText(r.rate)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {content.contactEmail && (
        isEditorPreview ? (
          <div className="w-full rounded-lg bg-theme-text py-2 text-center text-xs font-semibold text-theme-bg">
            {sanitizePlainText(content.ctaText)}
          </div>
        ) : (
          <a
            href={mailHref}
            className="block w-full rounded-lg bg-theme-text py-2.5 text-center text-xs font-semibold text-theme-bg hover:opacity-90"
          >
            {sanitizePlainText(content.ctaText)}
          </a>
        )
      )}
    </div>
  );
}

export const mediaKitWidget: WidgetDefinition<MediaKitContent, MediaKitSettings> = {
  type: "mediaKit",
  name: "Creator Media Kit",
  description: "Audience reach stats, engagement metrics, and sponsorship rate card for brand deals.",
  category: "content",
  icon: Award,
  schemaVersion: 1,
  contentSchema: mediaKitContentSchema,
  settingsSchema: mediaKitSettingsSchema,
  defaultContent: {
    heading: "Partnerships & Audience Reach",
    summary: "Reaching senior software engineers, indie founders, and product designers weekly.",
    metrics: [
      { id: "m1", platform: "YouTube", value: "48.2K", label: "Subscribers" },
      { id: "m2", platform: "GitHub", value: "6.4K", label: "Total Stars" },
      { id: "m3", platform: "Newsletter", value: "14.5K", label: "51% Avg Open" },
    ],
    rates: [
      { id: "r1", packageName: "Newsletter Primary Sponsor", rate: "$950" },
      { id: "r2", packageName: "Dedicated Video Spotlight", rate: "$2,400" },
    ],
    contactEmail: "sponsors@example.com",
    ctaText: "Inquire for Sponsorships",
  },
  defaultSettings: {
    showRates: true,
  },
  Editor: MediaKitEditor,
  Renderer: MediaKitRenderer,
};
