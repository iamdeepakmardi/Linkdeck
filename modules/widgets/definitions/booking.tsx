import React from "react";
import { z } from "zod";
import { CalendarCheck, ExternalLink } from "lucide-react";
import type { WidgetDefinition, WidgetEditorProps, WidgetRendererProps } from "../types";
import { getSafeEmbedUrl, sanitizePlainText, sanitizeUrl } from "../security";

export const bookingContentSchema = z.object({
  title: z.string().trim().min(1).max(100),
  description: z.string().trim().max(200).optional(),
  bookingUrl: z.string().trim().min(1),
  durationLabel: z.string().trim().max(40).default("30 min"),
  ctaText: z.string().trim().max(32).default("Book Time"),
});

export const bookingSettingsSchema = z.object({
  mode: z.enum(["card", "inline_embed"]).default("card"),
});

export type BookingContent = z.infer<typeof bookingContentSchema>;
export type BookingSettings = z.infer<typeof bookingSettingsSchema>;

function BookingEditor({
  content,
  settings,
  onChangeContent,
  onChangeSettings,
}: WidgetEditorProps<BookingContent, BookingSettings>) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Session Title
        </label>
        <input
          type="text"
          value={content.title}
          onChange={(e) => onChangeContent({ title: e.target.value })}
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Booking URL (Cal.com, Calendly, SavvyCal)
        </label>
        <input
          type="url"
          value={content.bookingUrl}
          onChange={(e) => onChangeContent({ bookingUrl: e.target.value })}
          placeholder="https://cal.com/your-handle/30min"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground"
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <input
          type="text"
          value={content.durationLabel}
          onChange={(e) => onChangeContent({ durationLabel: e.target.value })}
          placeholder="30 min"
          className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs text-foreground"
        />
        <input
          type="text"
          value={content.ctaText}
          onChange={(e) => onChangeContent({ ctaText: e.target.value })}
          placeholder="Book Time"
          className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs text-foreground"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Description (optional)
        </label>
        <textarea
          rows={2}
          value={content.description || ""}
          onChange={(e) => onChangeContent({ description: e.target.value })}
          className="w-full rounded-lg border border-border bg-background px-3 py-1.5 text-xs text-foreground resize-none"
        />
      </div>

      <div className="pt-2 border-t border-border">
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Display Mode
        </label>
        <select
          value={settings.mode}
          onChange={(e) =>
            onChangeSettings({ mode: e.target.value as "card" | "inline_embed" })
          }
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground"
        >
          <option value="card">Clean Booking Card</option>
          <option value="inline_embed">Inline Calendar Embed</option>
        </select>
      </div>
    </div>
  );
}

function BookingRenderer({
  content,
  settings,
  isEditorPreview,
}: WidgetRendererProps<BookingContent, BookingSettings>) {
  const embed = getSafeEmbedUrl(content.bookingUrl);
  const safeUrl = sanitizeUrl(content.bookingUrl);

  if (settings.mode === "inline_embed" && embed.isAllowed && embed.embedUrl) {
    return (
      <div className="w-full rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-theme-border bg-theme-bg-subtle">
          <span className="text-xs font-semibold text-theme-text">
            {sanitizePlainText(content.title)}
          </span>
          <span className="text-[11px] font-mono text-theme-text-muted">
            {sanitizePlainText(content.durationLabel)}
          </span>
        </div>
        <iframe
          src={embed.embedUrl}
          title={sanitizePlainText(content.title)}
          className="w-full h-[460px] border-0"
          loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        />
      </div>
    );
  }

  return (
    <div className="w-full rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-theme-border bg-theme-bg-subtle text-theme-accent">
          <CalendarCheck className="h-4 w-4" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h4 className="text-sm sm:text-base font-semibold text-theme-text">
              {sanitizePlainText(content.title)}
            </h4>
            <span className="rounded-full border border-theme-border bg-theme-bg-subtle px-2 py-0.5 text-[10px] font-mono text-theme-text-muted">
              {sanitizePlainText(content.durationLabel)}
            </span>
          </div>
          {content.description && (
            <p className="text-xs text-theme-text-muted mt-1">
              {sanitizePlainText(content.description)}
            </p>
          )}
        </div>
      </div>

      {isEditorPreview ? (
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-theme-text px-4 py-2 text-xs font-semibold text-theme-bg shrink-0">
          <span>{sanitizePlainText(content.ctaText)}</span>
          <ExternalLink className="h-3 w-3" />
        </span>
      ) : (
        <a
          href={safeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-theme-text px-4 py-2 text-xs font-semibold text-theme-bg hover:opacity-90 shrink-0"
        >
          <span>{sanitizePlainText(content.ctaText)}</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      )}
    </div>
  );
}

export const bookingWidget: WidgetDefinition<BookingContent, BookingSettings> = {
  type: "booking",
  name: "Calendar Booking",
  description: "1:1 discovery calls, coaching, or studio bookings via Cal.com, Calendly, or SavvyCal.",
  category: "conversion",
  icon: CalendarCheck,
  schemaVersion: 1,
  contentSchema: bookingContentSchema,
  settingsSchema: bookingSettingsSchema,
  defaultContent: {
    title: "1:1 Architecture & Design Review",
    description: "Book a focused 30-minute session to review your product or stack.",
    bookingUrl: "https://cal.com/alex/30min",
    durationLabel: "30 min",
    ctaText: "Schedule Call",
  },
  defaultSettings: {
    mode: "card",
  },
  Editor: BookingEditor,
  Renderer: BookingRenderer,
};
