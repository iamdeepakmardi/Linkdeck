import React from "react";
import { z } from "zod";
import { Code2 } from "lucide-react";
import type { WidgetDefinition, WidgetEditorProps, WidgetRendererProps } from "../types";
import { ALLOWED_EMBED_PROVIDERS, getSafeEmbedUrl, sanitizePlainText } from "../security";

export const customEmbedContentSchema = z.object({
  url: z.string().trim().min(1, "Embed URL is required"),
  title: z.string().trim().max(80).optional(),
});

export const customEmbedSettingsSchema = z.object({
  height: z.enum(["compact", "medium", "tall"]).default("medium"),
});

export type CustomEmbedContent = z.infer<typeof customEmbedContentSchema>;
export type CustomEmbedSettings = z.infer<typeof customEmbedSettingsSchema>;

const HEIGHT_CLASSES = {
  compact: "h-[152px]", // perfect for Spotify single/album
  medium: "h-[352px]", // standard podcast / Loom / SoundCloud
  tall: "h-[450px]", // full player
};

function CustomEmbedEditor({
  content,
  settings,
  onChangeContent,
  onChangeSettings,
}: WidgetEditorProps<CustomEmbedContent, CustomEmbedSettings>) {
  const embed = getSafeEmbedUrl(content.url);
  const supportedList = ALLOWED_EMBED_PROVIDERS.map((p) => p.name).join(", ");

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Embed URL
        </label>
        <input
          type="url"
          value={content.url}
          onChange={(e) => onChangeContent({ url: e.target.value })}
          placeholder="https://open.spotify.com/playlist/... or https://loom.com/..."
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
        <p className="text-[11px] text-theme-text-muted mt-1">
          Supported providers: {supportedList}. Raw HTML/JS is blocked for security.
        </p>
        {content.url && !embed.isAllowed && (
          <p className="text-[11px] text-amber-500 mt-1">
            This URL does not match any allowlisted embed provider.
          </p>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Player Title (Accessibility)
        </label>
        <input
          type="text"
          value={content.title || ""}
          onChange={(e) => onChangeContent({ title: e.target.value })}
          placeholder="Featured Playlist or Loom Walkthrough"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
      </div>

      <div className="pt-2 border-t border-border">
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Frame Height
        </label>
        <select
          value={settings.height}
          onChange={(e) =>
            onChangeSettings({ height: e.target.value as "compact" | "medium" | "tall" })
          }
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
        >
          <option value="compact">Compact (152px — Spotify bar)</option>
          <option value="medium">Medium (352px — Standard)</option>
          <option value="tall">Tall (450px — Full player)</option>
        </select>
      </div>
    </div>
  );
}

function CustomEmbedRenderer({
  content,
  settings,
}: WidgetRendererProps<CustomEmbedContent, CustomEmbedSettings>) {
  const embed = getSafeEmbedUrl(content.url);

  if (!embed.isAllowed || !embed.embedUrl) {
    return (
      <div className="w-full rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg-subtle p-6 text-center text-xs text-theme-text-muted">
        Embed unavailable. Please enter a valid URL from an authorized provider.
      </div>
    );
  }

  const heightClass = HEIGHT_CLASSES[settings.height || "medium"];

  return (
    <div
      className={`w-full overflow-hidden rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg-subtle ${heightClass}`}
    >
      <iframe
        src={embed.embedUrl}
        title={sanitizePlainText(content.title) || `${embed.providerName} embed`}
        className="h-full w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-same-origin allow-presentation allow-forms allow-popups"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      />
    </div>
  );
}

export const customEmbedWidget: WidgetDefinition<CustomEmbedContent, CustomEmbedSettings> = {
  type: "customEmbed",
  name: "Custom Embed",
  description: "Sandboxed embeds for Spotify, SoundCloud, Loom, YouTube, Cal.com, Tally, Figma & more.",
  category: "media",
  icon: Code2,
  schemaVersion: 1,
  contentSchema: customEmbedContentSchema,
  settingsSchema: customEmbedSettingsSchema,
  defaultContent: {
    url: "https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M",
    title: "Today's Top Hits",
  },
  defaultSettings: {
    height: "compact",
  },
  Editor: CustomEmbedEditor,
  Renderer: CustomEmbedRenderer,
};
