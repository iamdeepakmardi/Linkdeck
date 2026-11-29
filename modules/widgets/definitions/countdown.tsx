import { z } from "zod";
import { Clock } from "lucide-react";
import type { WidgetDefinition } from "../types";
import { CountdownEditor, CountdownRenderer } from "./countdown-client";

export const countdownContentSchema = z.object({
  title: z.string().trim().min(1).max(100),
  targetDate: z.string().trim().min(1),
  ctaText: z.string().trim().max(40).optional(),
  ctaUrl: z.string().trim().optional(),
  expiredMessage: z.string().trim().max(120).optional(),
});

export const countdownSettingsSchema = z.object({
  showSeconds: z.boolean().default(true),
});

export type CountdownContent = z.infer<typeof countdownContentSchema>;
export type CountdownSettings = z.infer<typeof countdownSettingsSchema>;

export const countdownWidget: WidgetDefinition<CountdownContent, CountdownSettings> = {
  type: "countdown",
  name: "Launch Countdown",
  description: "Live countdown timer for drops, events, webinars, and releases.",
  category: "conversion",
  icon: Clock,
  schemaVersion: 1,
  contentSchema: countdownContentSchema,
  settingsSchema: countdownSettingsSchema,
  defaultContent: {
    title: "Next Release Launches In",
    targetDate: "2027-01-01T00:00:00.000Z",
    ctaText: "Get Notified",
    ctaUrl: "https://example.com",
    expiredMessage: "Version 2.0 is Live!",
  },
  defaultSettings: {
    showSeconds: true,
  },
  Editor: CountdownEditor,
  Renderer: CountdownRenderer,
};
