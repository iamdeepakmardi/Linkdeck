import React from "react";
import { z } from "zod";
import { ArrowRight, Megaphone } from "lucide-react";
import type { WidgetDefinition, WidgetEditorProps, WidgetRendererProps } from "../types";
import { sanitizePlainText, sanitizeUrl } from "../security";

export const bannerContentSchema = z.object({
  badge: z.string().trim().max(24).optional(),
  headline: z.string().trim().min(1).max(120),
  subtext: z.string().trim().max(200).optional(),
  ctaText: z.string().trim().max(32).optional(),
  ctaUrl: z.string().trim().optional(),
});

export const bannerSettingsSchema = z.object({
  tone: z.enum(["accent", "subtle", "bordered"]).default("accent"),
});

export type BannerContent = z.infer<typeof bannerContentSchema>;
export type BannerSettings = z.infer<typeof bannerSettingsSchema>;

function BannerEditor({
  content,
  settings,
  onChangeContent,
  onChangeSettings,
}: WidgetEditorProps<BannerContent, BannerSettings>) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2">
        <div className="col-span-1">
          <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
            Badge
          </label>
          <input
            type="text"
            value={content.badge || ""}
            onChange={(e) => onChangeContent({ badge: e.target.value })}
            placeholder="NEW"
            className="w-full rounded-lg border border-border bg-background px-2.5 py-2 text-xs text-foreground"
          />
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
            Headline
          </label>
          <input
            type="text"
            value={content.headline}
            onChange={(e) => onChangeContent({ headline: e.target.value })}
            placeholder="Booking Q1 design sprints"
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Subtext (optional)
        </label>
        <input
          type="text"
          value={content.subtext || ""}
          onChange={(e) => onChangeContent({ subtext: e.target.value })}
          placeholder="2 slots remaining for next month."
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground"
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <input
          type="text"
          value={content.ctaText || ""}
          onChange={(e) => onChangeContent({ ctaText: e.target.value })}
          placeholder="CTA Label"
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

      <div className="pt-2 border-t border-border">
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Tone
        </label>
        <select
          value={settings.tone}
          onChange={(e) =>
            onChangeSettings({ tone: e.target.value as "accent" | "subtle" | "bordered" })
          }
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground"
        >
          <option value="accent">High-Contrast Accent</option>
          <option value="subtle">Soft Surface</option>
          <option value="bordered">Minimal Bordered</option>
        </select>
      </div>
    </div>
  );
}

function BannerRenderer({
  content,
  settings,
  isEditorPreview,
}: WidgetRendererProps<BannerContent, BannerSettings>) {
  const safeUrl = sanitizeUrl(content.ctaUrl);
  const isAccent = settings.tone === "accent";

  const wrapperClass = isAccent
    ? "bg-theme-text text-theme-bg border-theme-text"
    : settings.tone === "subtle"
    ? "bg-theme-bg-subtle text-theme-text border-theme-border"
    : "bg-theme-bg text-theme-text border-theme-text";

  return (
    <div
      className={`w-full rounded-[var(--radius,12px)] border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${wrapperClass}`}
    >
      <div className="space-y-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          {content.badge && (
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider ${
                isAccent
                  ? "bg-theme-bg text-theme-text"
                  : "border border-theme-border bg-theme-bg text-theme-accent"
              }`}
            >
              {sanitizePlainText(content.badge)}
            </span>
          )}
          <span className="text-sm font-semibold">{sanitizePlainText(content.headline)}</span>
        </div>
        {content.subtext && (
          <p className={`text-xs ${isAccent ? "opacity-80" : "text-theme-text-muted"}`}>
            {sanitizePlainText(content.subtext)}
          </p>
        )}
      </div>

      {content.ctaText && safeUrl !== "#" && (
        isEditorPreview ? (
          <span
            className={`shrink-0 inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold ${
              isAccent
                ? "bg-theme-bg text-theme-text"
                : "bg-theme-text text-theme-bg"
            }`}
          >
            <span>{sanitizePlainText(content.ctaText)}</span>
            <ArrowRight className="h-3 w-3" />
          </span>
        ) : (
          <a
            href={safeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`shrink-0 inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold hover:opacity-90 transition ${
              isAccent
                ? "bg-theme-bg text-theme-text"
                : "bg-theme-text text-theme-bg"
            }`}
          >
            <span>{sanitizePlainText(content.ctaText)}</span>
            <ArrowRight className="h-3 w-3" />
          </a>
        )
      )}
    </div>
  );
}

export const bannerWidget: WidgetDefinition<BannerContent, BannerSettings> = {
  type: "banner",
  name: "Announcement Banner",
  description: "High-visibility promo, waitlist, or availability announcement strip.",
  category: "conversion",
  icon: Megaphone,
  schemaVersion: 1,
  contentSchema: bannerContentSchema,
  settingsSchema: bannerSettingsSchema,
  defaultContent: {
    badge: "OPEN",
    headline: "Booking Q2 Product Design Sprints",
    subtext: "Limited to 2 partner teams per month.",
    ctaText: "Reserve Slot",
    ctaUrl: "https://cal.com",
  },
  defaultSettings: {
    tone: "accent",
  },
  Editor: BannerEditor,
  Renderer: BannerRenderer,
};
