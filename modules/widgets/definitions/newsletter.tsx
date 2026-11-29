import { z } from "zod";
import { MailPlus } from "lucide-react";
import type { WidgetDefinition } from "../types";
import { NewsletterEditor, NewsletterRenderer } from "./newsletter-client";

export const newsletterContentSchema = z.object({
  title: z.string().trim().min(1).max(100),
  description: z.string().trim().max(240).optional(),
  placeholder: z.string().trim().max(80).default("you@domain.com"),
  buttonText: z.string().trim().min(1).max(40).default("Subscribe"),
  successMessage: z.string().trim().max(160).default("You're on the list!"),
});

export const newsletterSettingsSchema = z.object({
  collectName: z.boolean().default(false),
});

export type NewsletterContent = z.infer<typeof newsletterContentSchema>;
export type NewsletterSettings = z.infer<typeof newsletterSettingsSchema>;

export const newsletterWidget: WidgetDefinition<NewsletterContent, NewsletterSettings> = {
  type: "newsletter",
  name: "Newsletter Capture",
  description: "Grow your email audience with native subscriber capture and CSV export.",
  category: "conversion",
  icon: MailPlus,
  schemaVersion: 1,
  contentSchema: newsletterContentSchema,
  settingsSchema: newsletterSettingsSchema,
  defaultContent: {
    title: "Join the Weekly Dispatch",
    description: "Short essays on design engineering, edge systems, and new releases.",
    placeholder: "you@domain.com",
    buttonText: "Subscribe",
    successMessage: "You're subscribed — welcome aboard!",
  },
  defaultSettings: {
    collectName: false,
  },
  Editor: NewsletterEditor,
  Renderer: NewsletterRenderer,
};
