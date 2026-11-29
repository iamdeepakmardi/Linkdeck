import {
  Briefcase,
  FolderGit2,
  Globe,
  MailCheck,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import { getWidgetDefinition } from "@/modules/widgets/registry";

export interface ExpansionObjective {
  id: string;
  title: string;
  badge: string;
  description: string;
  icon: LucideIcon;
  recommendedWidgets: Array<{
    type: string;
    overrideContent?: Record<string, unknown>;
    overrideSettings?: Record<string, unknown>;
  }>;
}

export const EXPANSION_OBJECTIVES: ExpansionObjective[] = [
  {
    id: "portfolio",
    title: "Build a Portfolio",
    badge: "For Designers & Developers",
    description:
      "Transform your link list into an intentional showcase of your best work, case studies, client testimonials, and direct inquiries.",
    icon: FolderGit2,
    recommendedWidgets: [
      {
        type: "text",
        overrideContent: {
          heading: "Selected Works & Case Studies",
          body: "A curated collection of digital products, design systems, and software architectures built for high performance and calm user experience.",
        },
      },
      { type: "projectCard" },
      { type: "imageGallery" },
      { type: "testimonials" },
      { type: "contactForm" },
      { type: "socialLinks" },
    ],
  },
  {
    id: "inquiries",
    title: "Get Client Inquiries",
    badge: "For Freelancers & Consultants",
    description:
      "Position your availability, consulting offerings, client social proof, and a friction-free intake message form.",
    icon: MailCheck,
    recommendedWidgets: [
      {
        type: "text",
        overrideContent: {
          heading: "Consulting & Advisory Services",
          body: "Partnering with founders and engineering leaders on product strategy, edge infrastructure, and design token implementations.",
        },
      },
      { type: "services" },
      { type: "testimonials" },
      { type: "contactForm" },
    ],
  },
  {
    id: "product",
    title: "Launch a Product",
    badge: "For Founders & Indie Makers",
    description:
      "Create a sleek landing page with video walkthroughs, key capabilities, early-access contact form, and direct buy/pre-order links.",
    icon: Rocket,
    recommendedWidgets: [
      {
        type: "projectCard",
        overrideContent: {
          title: "Version 1.0 Release",
          description: "Engineered from first principles for instant edge execution and zero cold starts.",
          url: "https://example.com/download",
          tags: "Available Now, macOS, Linux",
        },
      },
      { type: "video" },
      { type: "testimonials" },
      {
        type: "linkButton",
        overrideContent: {
          title: "Get Early Access Pass",
          url: "https://example.com/checkout",
          description: "Lifetime license with full source access and private discord.",
        },
      },
      { type: "contactForm" },
    ],
  },
  {
    id: "services",
    title: "Showcase Services",
    badge: "For Studios & Agencies",
    description:
      "Present package scopes, transparent pricing tiers, and client outcomes without building a complex multi-page agency site.",
    icon: Briefcase,
    recommendedWidgets: [
      {
        type: "text",
        overrideContent: {
          heading: "What We Do",
          body: "We architect, design, and ship production software for modern web platforms with obsessive craftsmanship.",
        },
      },
      { type: "services" },
      { type: "testimonials" },
      { type: "contactForm" },
    ],
  },
  {
    id: "personal-site",
    title: "Create a Personal Website",
    badge: "For Authors, Creators & Thinkers",
    description:
      "A complete personal home on the internet: longform essays, featured readings, favorite playlists, and social channels.",
    icon: Globe,
    recommendedWidgets: [
      {
        type: "text",
        overrideContent: {
          heading: "Principles & Reflections",
          body: "Writing about distributed systems, craft in software development, and building tools that respect user attention.",
        },
      },
      {
        type: "linkGroup",
        overrideContent: {
          groupTitle: "Essays & Notes",
          links: [
            {
              id: "e1",
              title: "The Case for Monolithic Repositories",
              url: "https://example.com/essay-1",
              subtitle: "Why small focused teams thrive with single-source versioning",
            },
            {
              id: "e2",
              title: "Latency as a Design Philosophy",
              url: "https://example.com/essay-2",
              subtitle: "The profound dignity of immediate software responses",
            },
          ],
        },
      },
      { type: "customEmbed" },
      { type: "socialLinks" },
    ],
  },
  {
    id: "creator-bento",
    title: "Creator Bento Grid",
    badge: "Carrd & Bio Sites Style",
    description:
      "A 2-column Bento layout pairing side-by-side cards, announcements, FAQs, and rich showcase blocks.",
    icon: Rocket,
    recommendedWidgets: [
      { type: "banner" },
      {
        type: "linkButton",
        overrideContent: {
          title: "Primary Offer / Newsletter",
          url: "https://example.com",
          description: "Weekly essays and resources",
          badgeText: "NEW",
        },
        overrideSettings: { _width: "half", highlight: true },
      },
      {
        type: "linkButton",
        overrideContent: {
          title: "Book a 1:1 Session",
          url: "https://cal.com",
          description: "30-minute strategy call",
        },
        overrideSettings: { _width: "half" },
      },
      { type: "imageGallery" },
      { type: "faq" },
      { type: "contactForm" },
    ],
  },
];

export function getObjective(id: string): ExpansionObjective | undefined {
  return EXPANSION_OBJECTIVES.find((o) => o.id === id);
}

/**
 * Builds the array of default widget inputs for a chosen objective.
 */
export function buildObjectiveWidgets(objectiveId: string) {
  const objective = getObjective(objectiveId);
  if (!objective) return [];

  return objective.recommendedWidgets
    .map((item) => {
      const def = getWidgetDefinition(item.type);
      if (!def) return null;

      return {
        type: def.type,
        content: { ...def.defaultContent, ...item.overrideContent },
        settings: { ...def.defaultSettings, ...item.overrideSettings },
        schema_version: def.schemaVersion,
      };
    })
    .filter(Boolean);
}
