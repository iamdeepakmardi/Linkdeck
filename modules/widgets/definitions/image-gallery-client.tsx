"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Trash2, X } from "lucide-react";
import type { WidgetEditorProps, WidgetRendererProps } from "../types";
import { sanitizePlainText, sanitizeUrl } from "../security";
import type { ImageGalleryContent, ImageGallerySettings } from "./image-gallery";

export function ImageGalleryEditor({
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
            Layout
          </label>
          <select
            value={settings.columns}
            onChange={(e) =>
              onChangeSettings({ columns: e.target.value as "2" | "3" | "carousel" })
            }
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
          >
            <option value="2">2 Columns</option>
            <option value="3">3 Columns</option>
            <option value="carousel">Swipeable Carousel</option>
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

export function ImageGalleryRenderer({
  content,
  settings,
  isEditorPreview,
}: WidgetRendererProps<ImageGalleryContent, ImageGallerySettings>) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const validImages = content.images.filter((img) => sanitizeUrl(img.url) !== "#");
  if (validImages.length === 0) return null;

  const aspectClass =
    settings.aspectRatio === "16/9"
      ? "aspect-[16/9]"
      : settings.aspectRatio === "4/3"
      ? "aspect-[4/3]"
      : "aspect-square";

  if (settings.columns === "carousel") {
    const safeIdx = activeIndex % validImages.length;
    const current = validImages[safeIdx];
    return (
      <div className="relative w-full">
        <div
          className={`relative overflow-hidden rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg-subtle ${aspectClass}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={sanitizeUrl(current.url)}
            alt={sanitizePlainText(current.alt) || "Carousel image"}
            className="h-full w-full object-cover cursor-zoom-in"
            onClick={() => !isEditorPreview && setLightboxIndex(safeIdx)}
          />
          {current.title && (
            <div className="absolute inset-x-0 bottom-0 bg-theme-bg/85 p-2.5 text-xs text-theme-text backdrop-blur-sm border-t border-theme-border/50">
              {sanitizePlainText(current.title)}
            </div>
          )}
          {validImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((safeIdx - 1 + validImages.length) % validImages.length)
                }
                aria-label="Previous image"
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-1.5 text-white hover:bg-black/80 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((safeIdx + 1) % validImages.length)}
                aria-label="Next image"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-1.5 text-white hover:bg-black/80 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}
        </div>

        {lightboxIndex !== null && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={sanitizeUrl(validImages[lightboxIndex].url)}
              alt={sanitizePlainText(validImages[lightboxIndex].alt)}
              className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}
      </div>
    );
  }

  const colClass = settings.columns === "3" ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2";

  return (
    <>
      <div className={`grid ${colClass} gap-2.5 w-full`}>
        {validImages.map((img, idx) => (
          <div
            key={img.id}
            onClick={() => !isEditorPreview && setLightboxIndex(idx)}
            className={`group relative overflow-hidden rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg-subtle shadow-xs ${aspectClass} ${
              !isEditorPreview ? "cursor-zoom-in" : ""
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={sanitizeUrl(img.url)}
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
        ))}
      </div>

      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={sanitizeUrl(validImages[lightboxIndex].url)}
            alt={sanitizePlainText(validImages[lightboxIndex].alt)}
            className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
