import { z } from "zod";
import { ShoppingBag } from "lucide-react";
import type { WidgetDefinition } from "../types";
import { DigitalProductEditor, DigitalProductRenderer } from "./digital-product-client";

export const digitalProductContentSchema = z.object({
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().max(300).optional(),
  priceDisplay: z.string().trim().min(1).max(24).default("$19"),
  priceCents: z.number().int().min(100).max(500_000).default(1900),
  coverUrl: z.string().trim().optional(),
  ctaText: z.string().trim().max(32).default("Buy Now"),
  checkoutUrl: z.string().trim().optional(),
  dodoProductId: z.string().trim().optional(),
});

export const digitalProductSettingsSchema = z.object({
  badge: z.string().trim().max(24).default("DIGITAL"),
});

export type DigitalProductContent = z.infer<typeof digitalProductContentSchema>;
export type DigitalProductSettings = z.infer<typeof digitalProductSettingsSchema>;

export const digitalProductWidget: WidgetDefinition<DigitalProductContent, DigitalProductSettings> = {
  type: "digitalProduct",
  name: "Digital Product",
  description: "Sell guides, templates, Notion kits, or downloads via Dodo Payments or external checkout.",
  category: "conversion",
  icon: ShoppingBag,
  schemaVersion: 1,
  contentSchema: digitalProductContentSchema,
  settingsSchema: digitalProductSettingsSchema,
  defaultContent: {
    title: "Design System Starter Kit",
    description: "40+ accessible React & Tailwind components, Figma tokens, and production documentation.",
    priceDisplay: "$29",
    priceCents: 2900,
    coverUrl: "",
    ctaText: "Get Instant Access",
    checkoutUrl: "https://example.com/checkout",
    dodoProductId: "",
  },
  defaultSettings: {
    badge: "DIGITAL KIT",
  },
  Editor: DigitalProductEditor,
  Renderer: DigitalProductRenderer,
};
