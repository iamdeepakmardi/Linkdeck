import type { WidgetCategory, WidgetDefinition } from "./types";
import { profileHeaderWidget } from "./definitions/profile-header";
import { linkButtonWidget } from "./definitions/link-button";
import { linkGroupWidget } from "./definitions/link-group";
import { socialLinksWidget } from "./definitions/social-links";
import { dividerWidget } from "./definitions/divider";
import { spacerWidget } from "./definitions/spacer";
import { textWidget } from "./definitions/text";
import { imageWidget } from "./definitions/image";
import { imageGalleryWidget } from "./definitions/image-gallery";
import { projectCardWidget } from "./definitions/project-card";
import { videoWidget } from "./definitions/video";
import { servicesWidget } from "./definitions/services";
import { testimonialsWidget } from "./definitions/testimonials";
import { contactFormWidget } from "./definitions/contact-form";
import { customEmbedWidget } from "./definitions/custom-embed";
import { faqWidget } from "./definitions/faq";
import { countdownWidget } from "./definitions/countdown";
import { bannerWidget } from "./definitions/banner";
import { newsletterWidget } from "./definitions/newsletter";
import { tipJarWidget } from "./definitions/tip-jar";
import { digitalProductWidget } from "./definitions/digital-product";
import { bookingWidget } from "./definitions/booking";
import { mediaKitWidget } from "./definitions/media-kit";

 
export const WIDGET_REGISTRY: Record<string, WidgetDefinition<any, any>> = {
  // Profile & Social
  profileHeader: profileHeaderWidget,
  socialLinks: socialLinksWidget,

  // Links
  linkButton: linkButtonWidget,
  linkGroup: linkGroupWidget,

  // Content
  text: textWidget,
  projectCard: projectCardWidget,
  testimonials: testimonialsWidget,
  faq: faqWidget,
  mediaKit: mediaKitWidget,

  // Media
  image: imageWidget,
  imageGallery: imageGalleryWidget,
  video: videoWidget,
  customEmbed: customEmbedWidget,

  // Conversion
  services: servicesWidget,
  contactForm: contactFormWidget,
  countdown: countdownWidget,
  banner: bannerWidget,
  newsletter: newsletterWidget,
  tipJar: tipJarWidget,
  digitalProduct: digitalProductWidget,
  booking: bookingWidget,

  // Layout
  divider: dividerWidget,
  spacer: spacerWidget,
};

 
export function getWidgetDefinition(type: string): WidgetDefinition<any, any> | undefined {
  return WIDGET_REGISTRY[type];
}

 
export function getAllWidgets(): WidgetDefinition<any, any>[] {
  return Object.values(WIDGET_REGISTRY);
}

 
export function getWidgetsByCategory(category: WidgetCategory): WidgetDefinition<any, any>[] {
  return getAllWidgets().filter((w) => w.category === category);
}

export const WIDGET_CATEGORIES: Array<{ id: WidgetCategory; label: string }> = [
  { id: "profile", label: "Profile" },
  { id: "links", label: "Links & Buttons" },
  { id: "content", label: "Showcase & Content" },
  { id: "media", label: "Media & Embeds" },
  { id: "conversion", label: "Conversion & Forms" },
  { id: "layout", label: "Layout & Spacing" },
];

/**
 * Validates untrusted widget content safely against its registered schema.
 * If data is corrupt or outdated, gracefully falls back to default content (never 500).
 */
export function validateWidgetContent<T = Record<string, unknown>>(
  type: string,
  rawContent: unknown,
  schemaVersion = 1
): T {
  const def = getWidgetDefinition(type);
  if (!def) {
    return (rawContent as T) || ({} as T);
  }

  // Handle migration if needed
  let content = rawContent;
  if (def.migrate && schemaVersion < def.schemaVersion) {
    try {
      content = def.migrate(content, schemaVersion);
    } catch {
      content = def.defaultContent;
    }
  }

  const result = def.contentSchema.safeParse(content);
  if (result.success) {
    return result.data as T;
  }

  console.warn(
    `[Widget Validation] Content fallback used for type "${type}":`,
    result.error.flatten()
  );
  return def.defaultContent as T;
}

/**
 * Validates untrusted widget settings safely.
 */
export function validateWidgetSettings<T = Record<string, unknown>>(
  type: string,
  rawSettings: unknown
): T {
  const def = getWidgetDefinition(type);
  if (!def) {
    return (rawSettings as T) || ({} as T);
  }

  const result = def.settingsSchema.safeParse(rawSettings);
  if (result.success) {
    return result.data as T;
  }

  return def.defaultSettings as T;
}
