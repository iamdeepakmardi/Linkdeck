import { z } from "zod";
import { HelpCircle } from "lucide-react";
import type { WidgetDefinition } from "../types";
import { FaqEditor, FaqRenderer } from "./faq-client";

const faqItemSchema = z.object({
  id: z.string(),
  question: z.string().trim().min(1).max(160),
  answer: z.string().trim().min(1).max(800),
});

export const faqContentSchema = z.object({
  heading: z.string().trim().max(80).optional(),
  items: z.array(faqItemSchema).min(1),
});

export const faqSettingsSchema = z.object({
  openFirst: z.boolean().default(true),
});

export type FaqContent = z.infer<typeof faqContentSchema>;
export type FaqSettings = z.infer<typeof faqSettingsSchema>;

export const faqWidget: WidgetDefinition<FaqContent, FaqSettings> = {
  type: "faq",
  name: "FAQ Accordion",
  description: "Expandable Q&A items for offers, launches, and client inquiries.",
  category: "content",
  icon: HelpCircle,
  schemaVersion: 1,
  contentSchema: faqContentSchema,
  settingsSchema: faqSettingsSchema,
  defaultContent: {
    heading: "Frequently Asked Questions",
    items: [
      {
        id: "f1",
        question: "What is your typical project turnaround?",
        answer: "Most design systems and web builds ship within 2 to 4 weeks.",
      },
      {
        id: "f2",
        question: "Do you offer ongoing retainer support?",
        answer: "Yes, monthly advisory and engineering retainers are available upon request.",
      },
    ],
  },
  defaultSettings: {
    openFirst: true,
  },
  Editor: FaqEditor,
  Renderer: FaqRenderer,
};
