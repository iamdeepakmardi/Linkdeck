import React from "react";
import { z } from "zod";
import { ImageIcon } from "lucide-react";
import type { WidgetDefinition, WidgetEditorProps, WidgetRendererProps } from "../types";
import { sanitizePlainText, sanitizeUrl } from "../security";
import { MediaPicker } from "@/components/media/media-picker";

export const imageContentSchema = z.object({
  url: z.string().trim().min(1, "Image URL is required"),
  alt: z.string().trim().max(120).default("Image"),
  caption: z.string().trim().max(160).optional(),
});

export const imageSettingsSchema = z.object({
  aspectRatio: z.enum(["auto", "16/9", "4/3", "1/1"]).default("16/9"),
});

export type ImageContent = z.infer<typeof imageContentSchema>;
export type ImageSettings = z.infer<typeof imageSettingsSchema>;

const ASPECT_CLASSES = {
  auto: "aspect-auto",
  "16/9": "aspect-[16/9]",
  "4/3": "aspect-[4/3]",
  "1/1": "aspect-square",
};

function ImageEditor({
  content,
  settings,
  onChangeContent,
  onChangeSettings,
}: WidgetEditorProps<ImageContent, ImageSettings>) {
  return (
    <div className="space-y-4">
      <MediaPicker
        label="Image Asset"
        value={content.url}
        onChange={(url) => onChangeContent({ url })}
      />

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Alt Description (Accessibility)
        </label>
        <input
          type="text"
          value={content.alt}
          onChange={(e) => onChangeContent({ alt: e.target.value })}
          placeholder="Descriptive alt text for screen readers"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Caption (optional)
        </label>
        <input
          type="text"
          value={content.caption || ""}
          onChange={(e) => onChangeContent({ caption: e.target.value })}
          placeholder="Photography by ..."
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
              aspectRatio: e.target.value as "auto" | "16/9" | "4/3" | "1/1",
            })
          }
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
        >
          <option value="16/9">16:9 Widescreen</option>
          <option value="4/3">4:3 Standard</option>
          <option value="1/1">1:1 Square</option>
          <option value="auto">Natural Image Aspect</option>
        </select>
      </div>
    </div>
  );
}

function ImageRenderer({
  content,
  settings,
}: WidgetRendererProps<ImageContent, ImageSettings>) {
  const safeSrc = sanitizeUrl(content.url);
  const aspectClass = ASPECT_CLASSES[settings.aspectRatio || "16/9"];

  if (!content.url || safeSrc === "#") {
    return (
      <div className="w-full rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg-subtle p-8 text-center text-xs text-theme-text-muted">
        No image specified
      </div>
    );
  }

  return (
    <figure className="w-full space-y-1.5">
      <div
        className={`w-full overflow-hidden rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg-subtle shadow-xs ${aspectClass}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={safeSrc}
          alt={sanitizePlainText(content.alt) || "Image"}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      {content.caption && (
        <figcaption className="text-left text-[13px] leading-relaxed text-theme-text-muted pt-0.5">
          {sanitizePlainText(content.caption)}
        </figcaption>
      )}
    </figure>
  );
}

export const imageWidget: WidgetDefinition<ImageContent, ImageSettings> = {
  type: "image",
  name: "Single Image",
  description: "Edge-to-edge responsive image with optional caption and aspect ratio.",
  category: "media",
  icon: ImageIcon,
  schemaVersion: 1,
  contentSchema: imageContentSchema,
  settingsSchema: imageSettingsSchema,
  defaultContent: {
    url: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    alt: "Minimal workspace with laptop and notebook",
    caption: "Studio workstation, 2026",
  },
  defaultSettings: {
    aspectRatio: "16/9",
  },
  Editor: ImageEditor,
  Renderer: ImageRenderer,
};
