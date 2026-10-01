import { z } from "zod";
import { MailCheck } from "lucide-react";
import type { WidgetDefinition } from "../types";
import { ContactFormEditor, ContactFormRenderer } from "./contact-form-client";

export const contactFormContentSchema = z.object({
  title: z.string().trim().max(80).default("Get in Touch"),
  description: z.string().trim().max(200).default("Send a direct note to my inbox."),
  successMessage: z.string().trim().max(160).default("Thank you! Your note has been received."),
});

export const contactFormSettingsSchema = z.object({
  buttonText: z.string().trim().default("Send Message"),
});

export type ContactFormContent = z.infer<typeof contactFormContentSchema>;
export type ContactFormSettings = z.infer<typeof contactFormSettingsSchema>;

export const contactFormWidget: WidgetDefinition<ContactFormContent, ContactFormSettings> = {
  type: "contactForm",
  name: "Contact Form",
  description: "Secure, spam-protected message form directly connected to your inbox.",
  category: "conversion",
  icon: MailCheck,
  schemaVersion: 1,
  contentSchema: contactFormContentSchema,
  settingsSchema: contactFormSettingsSchema,
  defaultContent: {
    title: "Send a Message",
    description: "Inquire about collaborations, speaking, or advisory roles.",
    successMessage: "Thank you for reaching out! I typically reply within 24 hours.",
  },
  defaultSettings: {
    buttonText: "Send Note",
  },
  Editor: ContactFormEditor,
  Renderer: ContactFormRenderer,
};
