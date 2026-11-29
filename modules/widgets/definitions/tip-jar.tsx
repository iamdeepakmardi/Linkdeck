import { z } from "zod";
import { Coffee } from "lucide-react";
import type { WidgetDefinition } from "../types";
import { TipJarEditor, TipJarRenderer } from "./tip-jar-client";

export const tipJarContentSchema = z.object({
  title: z.string().trim().min(1).max(80),
  description: z.string().trim().max(200).optional(),
  presets: z.array(z.number().int().min(1).max(1000)).min(1).max(4).default([5, 10, 25]),
  currency: z.string().trim().min(3).max(8).default("USD"),
  fallbackPaymentUrl: z.string().trim().optional(),
  dodoProductId: z.string().trim().optional(),
});

export const tipJarSettingsSchema = z.object({
  allowCustomAmount: z.boolean().default(true),
  allowSupporterNote: z.boolean().default(true),
});

export type TipJarContent = z.infer<typeof tipJarContentSchema>;
export type TipJarSettings = z.infer<typeof tipJarSettingsSchema>;

export const tipJarWidget: WidgetDefinition<TipJarContent, TipJarSettings> = {
  type: "tipJar",
  name: "Fan Tip Jar",
  description: "Accept $5, $10, $25 or custom creator tips with optional supporter notes.",
  category: "conversion",
  icon: Coffee,
  schemaVersion: 1,
  contentSchema: tipJarContentSchema,
  settingsSchema: tipJarSettingsSchema,
  defaultContent: {
    title: "Buy Me a Coffee",
    description: "Support open-source templates, guides, and creative tools.",
    presets: [5, 10, 25],
    currency: "USD",
    fallbackPaymentUrl: "",
  },
  defaultSettings: {
    allowCustomAmount: true,
    allowSupporterNote: true,
  },
  Editor: TipJarEditor,
  Renderer: TipJarRenderer,
};
