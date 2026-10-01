import React from "react";
import { z } from "zod";
import { Video } from "lucide-react";
import type { WidgetDefinition, WidgetEditorProps, WidgetRendererProps } from "../types";
import { getSafeEmbedUrl, sanitizePlainText } from "../security";

export const videoContentSchema = z.object({
  url: z.string().trim().min(1, "Video URL is required"),
  caption: z.string().trim().max(160).optional(),
});

export const videoSettingsSchema = z.object({
  aspectRatio: z.enum(["16/9", "4/3", "1/1"]).default("16/9"),
});

export type VideoContent = z.infer<typeof videoContentSchema>;
export type VideoSettings = z.infer<typeof videoSettingsSchema>;

function VideoEditor({
  content,
  settings,
  onChangeContent,
  onChangeSettings,
}: WidgetEditorProps<VideoContent, VideoSettings>) {
  const embedInfo = getSafeEmbedUrl(content.url);

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Video URL (YouTube or Vimeo)
        </label>
        <input
          type="url"
          value={content.url}
          onChange={(e) => onChangeContent({ url: e.target.value })}
          placeholder="https://www.youtube.com/watch?v=..."
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
        {content.url && !embedInfo.isAllowed && (
          <p className="text-[11px] text-amber-500 mt-1">
            Please enter a valid YouTube or Vimeo URL.
          </p>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Caption (optional)
        </label>
        <input
          type="text"
          value={content.caption || ""}
          onChange={(e) => onChangeContent({ caption: e.target.value })}
          placeholder="Demo presentation, 2026"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
      </div>

      <div className="pt-2 border-t border-border">
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Aspect Ratio
        </label>
        <select
          value={settings.aspectRatio}
          onChange={(e) =>
            onChangeSettings({
              aspectRatio: e.target.value as "16/9" | "4/3" | "1/1",
            })
          }
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
        >
          <option value="16/9">16:9 Standard Video</option>
          <option value="4/3">4:3 Classic</option>
          <option value="1/1">1:1 Square</option>
        </select>
      </div>
    </div>
  );
}

function VideoRenderer({
  content,
  settings,
}: WidgetRendererProps<VideoContent, VideoSettings>) {
  const embed = getSafeEmbedUrl(content.url);

  if (!embed.isAllowed || !embed.embedUrl) {
    return (
      <div className="w-full rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg-subtle p-8 text-center text-xs text-theme-text-muted">
        Video unavailable or unsupported provider.
      </div>
    );
  }

  const aspectClass =
    settings.aspectRatio === "4/3"
      ? "aspect-[4/3]"
      : settings.aspectRatio === "1/1"
      ? "aspect-square"
      : "aspect-[16/9]";

  return (
    <div className="w-full space-y-2">
      <div
        className={`w-full overflow-hidden rounded-[var(--radius,12px)] border border-theme-border bg-black ${aspectClass}`}
      >
        <iframe
          src={embed.embedUrl}
          title="Video player"
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer"
          sandbox="allow-scripts allow-same-origin allow-presentation"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      {content.caption && (
        <p className="text-center text-xs text-theme-text-muted">
          {sanitizePlainText(content.caption)}
        </p>
      )}
    </div>
  );
}

export const videoWidget: WidgetDefinition<VideoContent, VideoSettings> = {
  type: "video",
  name: "Video Embed",
  description: "Secure, sandboxed video embed from YouTube or Vimeo.",
  category: "media",
  icon: Video,
  schemaVersion: 1,
  contentSchema: videoContentSchema,
  settingsSchema: videoSettingsSchema,
  defaultContent: {
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    caption: "Product walk-through",
  },
  defaultSettings: {
    aspectRatio: "16/9",
  },
  Editor: VideoEditor,
  Renderer: VideoRenderer,
};
