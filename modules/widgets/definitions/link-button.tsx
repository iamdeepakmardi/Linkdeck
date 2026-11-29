import { z } from "zod";
import { Link2 } from "lucide-react";
import type { WidgetDefinition } from "../types";
import { LinkButtonEditor, LinkButtonRenderer } from "./link-button-client";

export const resolvedLinkSchema = z
  .object({
    originalUrl: z.string(),
    type: z.enum(["embed_iframe", "public_card", "smart_link", "og_preview"]),
    provider: z.string(),
    metadata: z.record(z.unknown()),
  })
  .optional();

export const linkButtonContentSchema = z.object({
  title: z.string().trim().min(1, "Link title cannot be empty").max(100),
  url: z.string().trim().min(1, "URL is required"),
  description: z.string().trim().max(160).optional(),
  thumbnailUrl: z.string().trim().optional(),
  badgeText: z.string().trim().max(24).optional(),
  resolvedData: resolvedLinkSchema,
});

export const linkButtonSettingsSchema = z.object({
  showChevron: z.boolean().default(true),
  openInNewTab: z.boolean().default(true),
  highlight: z.boolean().default(false),
  smartMode: z.boolean().default(false),
  animation: z.enum(["none", "pulse", "wiggle", "glow"]).default("none"),
});

export type LinkButtonContent = z.infer<typeof linkButtonContentSchema>;
export type LinkButtonSettings = z.infer<typeof linkButtonSettingsSchema>;

export const linkButtonWidget: WidgetDefinition<LinkButtonContent, LinkButtonSettings> = {
  type: "linkButton",
  name: "Link Button",
  description: "Full-width link button with optional Zero-Connector Smart Resolve card/embed.",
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
    smartMode: false,
    animation: "none",
  },
  Editor: LinkButtonEditor,
  Renderer: LinkButtonRenderer,
};
