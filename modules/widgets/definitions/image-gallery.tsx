import React from "react";
import { z } from "zod";
import { LayoutGrid, Plus, Trash2 } from "lucide-react";
import type { WidgetDefinition, WidgetEditorProps, WidgetRendererProps } from "../types";
import { sanitizePlainText, sanitizeUrl } from "../security";

const galleryItemSchema = z.object({
  id: z.string(),
  url: z.string().trim().min(1),
  alt: z.string().trim().default("Gallery item"),
  title: z.string().trim().optional(),
});

export const imageGalleryContentSchema = z.object({
  images: z.array(galleryItemSchema).min(1),
});

export const imageGallerySettingsSchema = z.object({
  columns: z.enum(["2", "3"]).default("2"),
  aspectRatio: z.enum(["1/1", "4/3", "16/9"]).default("1/1"),
});

export type ImageGalleryContent = z.infer<typeof imageGalleryContentSchema>;
export type ImageGallerySettings = z.infer<typeof imageGallerySettingsSchema>;

function ImageGalleryEditor({
  content,
  settings,
  onChangeContent,
  onChangeSettings,
}: WidgetEditorProps<ImageGalleryContent, ImageGallerySettings>) {
  const addImage = () => {
    const newItem = {
      id: Math.random().toString(36).slice(2, 9),
      url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
      alt: "Technology photo",
      title: "",
    };
    onChangeContent({ images: [...content.images, newItem] });
  };

  const removeImage = (idx: number) => {
    if (content.images.length <= 1) return;
    const updated = content.images.filter((_, i) => i !== idx);
    onChangeContent({ images: updated });
  };

  const updateImage = (idx: number, patch: Partial<(typeof content.images)[0]>) => {
    const updated = content.images.map((item, i) =>
      i === idx ? { ...item, ...patch } : item
    );
    onChangeContent({ images: updated });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-theme-text-muted">
          Gallery Photos ({content.images.length})
        </span>
        <button
          type="button"
          onClick={addImage}
          className="inline-flex items-center gap-1 text-xs font-semibold text-foreground hover:underline"
        >
          <Plus className="h-3 w-3" />
          Add image
        </button>
      </div>

      <div className="space-y-3">
        {content.images.map((item, idx) => (
          <div
            key={item.id}
            className="rounded-lg border border-border bg-theme-bg-subtle p-3 space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <input
                type="url"
                value={item.url}
                onChange={(e) => updateImage(idx, { url: e.target.value })}
                placeholder="Image URL"
                className="w-full rounded border border-border bg-background px-2.5 py-1 text-xs text-foreground focus:outline-none"
              />
              {content.images.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeImage(idx)}
                  className="text-theme-text-muted hover:text-red-500 p-1"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={item.title || ""}
                onChange={(e) => updateImage(idx, { title: e.target.value })}
                placeholder="Caption (optional)"
                className="w-full rounded border border-border bg-background px-2 py-1 text-xs text-foreground focus:outline-none"
              />
              <input
                type="text"
                value={item.alt}
                onChange={(e) => updateImage(idx, { alt: e.target.value })}
                placeholder="Alt text"
                className="w-full rounded border border-border bg-background px-2 py-1 text-xs text-foreground focus:outline-none"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
            Columns
          </label>
          <select
            value={settings.columns}
            onChange={(e) =>
              onChangeSettings({ columns: e.target.value as "2" | "3" })
            }
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
          >
            <option value="2">2 Columns</option>
            <option value="3">3 Columns</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
            Aspect Ratio
          </label>
          <select
            value={settings.aspectRatio}
            onChange={(e) =>
              onChangeSettings({
                aspectRatio: e.target.value as "1/1" | "4/3" | "16/9",
              })
            }
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
          >
            <option value="1/1">1:1 Square</option>
            <option value="4/3">4:3 Standard</option>
            <option value="16/9">16:9 Widescreen</option>
          </select>
        </div>
      </div>
    </div>
  );
}

function ImageGalleryRenderer({
  content,
  settings,
}: WidgetRendererProps<ImageGalleryContent, ImageGallerySettings>) {
  const colClass = settings.columns === "3" ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2";
  const aspectClass =
    settings.aspectRatio === "16/9"
      ? "aspect-[16/9]"
      : settings.aspectRatio === "4/3"
      ? "aspect-[4/3]"
      : "aspect-square";

  return (
    <div className={`grid ${colClass} gap-2.5 w-full`}>
      {content.images.map((img) => {
        const safeSrc = sanitizeUrl(img.url);
        if (safeSrc === "#") return null;

        return (
          <div
            key={img.id}
            className={`group relative overflow-hidden rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg-subtle shadow-xs ${aspectClass}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={safeSrc}
              alt={sanitizePlainText(img.alt) || "Gallery image"}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-140 ease-out group-hover:scale-105"
            />
            {img.title && (
              <div className="absolute inset-x-0 bottom-0 bg-background/85 p-2 text-theme-text-muted text-[12px] text-left truncate backdrop-blur-sm border-t border-border/40">
                {sanitizePlainText(img.title)}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export const imageGalleryWidget: WidgetDefinition<ImageGalleryContent, ImageGallerySettings> = {
  type: "imageGallery",
  name: "Image Gallery",
  description: "Responsive 2 or 3 column photo grid with 8px gaps and smooth hover.",
  category: "media",
  icon: LayoutGrid,
  schemaVersion: 1,
  contentSchema: imageGalleryContentSchema,
  settingsSchema: imageGallerySettingsSchema,
  defaultContent: {
    images: [
      {
        id: "g1",
        url: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80",
        alt: "Design work",
        title: "Brand Identity",
      },
      {
        id: "g2",
        url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
        alt: "Development work",
        title: "Web Platform",
      },
    ],
  },
  defaultSettings: {
    columns: "2",
    aspectRatio: "1/1",
  },
  Editor: ImageGalleryEditor,
  Renderer: ImageGalleryRenderer,
};
