import React from "react";
import { z } from "zod";
import { ChevronRight, ExternalLink, Link2 } from "lucide-react";
import type { WidgetDefinition, WidgetEditorProps, WidgetRendererProps } from "../types";
import { sanitizePlainText, sanitizeUrl } from "../security";

export const linkButtonContentSchema = z.object({
  title: z.string().trim().min(1, "Link title cannot be empty").max(100),
  url: z.string().trim().min(1, "URL is required"),
  description: z.string().trim().max(160).optional(),
});

export const linkButtonSettingsSchema = z.object({
  showChevron: z.boolean().default(true),
  openInNewTab: z.boolean().default(true),
  highlight: z.boolean().default(false),
});

export type LinkButtonContent = z.infer<typeof linkButtonContentSchema>;
export type LinkButtonSettings = z.infer<typeof linkButtonSettingsSchema>;

function LinkButtonEditor({
  content,
  settings,
  onChangeContent,
  onChangeSettings,
}: WidgetEditorProps<LinkButtonContent, LinkButtonSettings>) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Button Label
        </label>
        <input
          type="text"
          value={content.title}
          onChange={(e) => onChangeContent({ title: e.target.value })}
          placeholder="My Portfolio"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Target URL
        </label>
        <input
          type="url"
          value={content.url}
          onChange={(e) => onChangeContent({ url: e.target.value })}
          placeholder="https://example.com"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Subtitle / Details (optional)
        </label>
        <input
          type="text"
          value={content.description || ""}
          onChange={(e) => onChangeContent({ description: e.target.value })}
          placeholder="Articles, case studies, and code experiments"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
      </div>

      <div className="space-y-2 pt-2 border-t border-border">
        <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-foreground">
          <input
            type="checkbox"
            checked={settings.showChevron}
            onChange={(e) => onChangeSettings({ showChevron: e.target.checked })}
            className="rounded border-border text-foreground"
          />
          <span>Show trailing chevron arrow</span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-foreground">
          <input
            type="checkbox"
            checked={settings.highlight}
            onChange={(e) => onChangeSettings({ highlight: e.target.checked })}
            className="rounded border-border text-foreground"
          />
          <span>Highlight button with border ring</span>
        </label>
      </div>
    </div>
  );
}

function LinkButtonRenderer({
  content,
  settings,
  isEditorPreview,
}: WidgetRendererProps<LinkButtonContent, LinkButtonSettings>) {
  const safeHref = sanitizeUrl(content.url);
  const target = settings.openInNewTab ? "_blank" : undefined;
  const rel = settings.openInNewTab ? "noopener noreferrer" : undefined;

  const contentElement = (
    <div
      className={`group w-full rounded-[var(--radius,12px)] border p-4 transition-all duration-120 ${
        settings.highlight
          ? "border-theme-text bg-theme-bg shadow-sm"
          : "border-theme-border bg-theme-bg hover:border-theme-text"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-col min-w-0">
          <span className="font-medium text-[15px] leading-snug text-theme-text truncate">
            {sanitizePlainText(content.title) || "Link Title"}
          </span>
          {content.description && (
            <span className="text-xs text-theme-text-muted mt-0.5 truncate">
              {sanitizePlainText(content.description)}
            </span>
          )}
        </div>

        {settings.showChevron ? (
          <ChevronRight className="h-4 w-4 shrink-0 text-theme-text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-theme-text" />
        ) : (
          <ExternalLink className="h-3.5 w-3.5 shrink-0 text-theme-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
        )}
      </div>
    </div>
  );

  if (isEditorPreview) {
    return <div className="w-full">{contentElement}</div>;
  }

  return (
    <a
      href={safeHref}
      target={target}
      rel={rel}
      className="block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-text focus-visible:ring-offset-2 rounded-[var(--radius,12px)]"
    >
      {contentElement}
    </a>
  );
}

export const linkButtonWidget: WidgetDefinition<LinkButtonContent, LinkButtonSettings> = {
  type: "linkButton",
  name: "Link Button",
  description: "Standard full-width clean link button with title, subtitle, and chevron.",
  category: "links",
  icon: Link2,
  schemaVersion: 1,
  contentSchema: linkButtonContentSchema,
  settingsSchema: linkButtonSettingsSchema,
  defaultContent: {
    title: "Read My Latest Essay",
    url: "https://example.com/essay",
    description: "Designing for calmness and intentional focus in software.",
  },
  defaultSettings: {
    showChevron: true,
    openInNewTab: true,
    highlight: false,
  },
  Editor: LinkButtonEditor,
  Renderer: LinkButtonRenderer,
};
