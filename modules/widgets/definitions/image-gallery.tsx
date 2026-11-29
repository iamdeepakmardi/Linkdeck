import { z } from "zod";
import { LayoutGrid } from "lucide-react";
import type { WidgetDefinition } from "../types";
import { ImageGalleryEditor, ImageGalleryRenderer } from "./image-gallery-client";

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
  columns: z.enum(["2", "3", "carousel"]).default("2"),
  aspectRatio: z.enum(["1/1", "4/3", "16/9"]).default("1/1"),
});

export type ImageGalleryContent = z.infer<typeof imageGalleryContentSchema>;
export type ImageGallerySettings = z.infer<typeof imageGallerySettingsSchema>;

export const imageGalleryWidget: WidgetDefinition<ImageGalleryContent, ImageGallerySettings> = {
  type: "imageGallery",
  name: "Image Gallery",
  description: "2/3-column photo grid or swipeable carousel with lightbox zoom.",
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
