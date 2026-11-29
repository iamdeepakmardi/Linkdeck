import React from "react";
import { z } from "zod";
import {
  Globe,
  Mail,
  Share2,
  Twitter,
  Github,
  Linkedin,
  Youtube,
  Instagram,
  Music,
  Music2,
  Tv2,
  MessageCircle,
  Send,
  AtSign,
  Cloud,
  BookOpen,
  Coffee,
  Heart,
  Layers,
  Figma,
  Plus,
  Trash2,
} from "lucide-react";
import type { WidgetDefinition, WidgetEditorProps, WidgetRendererProps } from "../types";
import { sanitizeUrl } from "../security";

export const SOCIAL_PLATFORMS = [
  "github",
  "twitter",
  "linkedin",
  "youtube",
  "instagram",
  "tiktok",
  "twitch",
  "discord",
  "threads",
  "bluesky",
  "substack",
  "dribbble",
  "behance",
  "whatsapp",
  "telegram",
  "patreon",
  "kofi",
  "spotify",
  "email",
  "website",
] as const;

export type SocialPlatform = (typeof SOCIAL_PLATFORMS)[number];

const socialItemSchema = z.object({
  id: z.string(),
  platform: z.enum(SOCIAL_PLATFORMS),
  url: z.string().trim().min(1),
});

export const socialLinksContentSchema = z.object({
  links: z.array(socialItemSchema),
});

export const socialLinksSettingsSchema = z.object({
  size: z.enum(["small", "medium", "large"]).default("medium"),
  style: z.enum(["minimal", "pill", "card"]).default("minimal"),
});

export type SocialLinksContent = z.infer<typeof socialLinksContentSchema>;
export type SocialLinksSettings = z.infer<typeof socialLinksSettingsSchema>;

const PLATFORM_META: Record<
  SocialPlatform,
  { label: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  github: { label: "GitHub", Icon: Github },
  twitter: { label: "X / Twitter", Icon: Twitter },
  linkedin: { label: "LinkedIn", Icon: Linkedin },
  youtube: { label: "YouTube", Icon: Youtube },
  instagram: { label: "Instagram", Icon: Instagram },
  tiktok: { label: "TikTok", Icon: Music2 },
  twitch: { label: "Twitch", Icon: Tv2 },
  discord: { label: "Discord", Icon: MessageCircle },
  threads: { label: "Threads", Icon: AtSign },
  bluesky: { label: "Bluesky", Icon: Cloud },
  substack: { label: "Substack", Icon: BookOpen },
  dribbble: { label: "Dribbble", Icon: Figma },
  behance: { label: "Behance", Icon: Layers },
  whatsapp: { label: "WhatsApp", Icon: MessageCircle },
  telegram: { label: "Telegram", Icon: Send },
  patreon: { label: "Patreon", Icon: Heart },
  kofi: { label: "Ko-fi", Icon: Coffee },
  spotify: { label: "Spotify", Icon: Music },
  email: { label: "Email", Icon: Mail },
  website: { label: "Website", Icon: Globe },
};

function SocialLinksEditor({
  content,
  settings,
  onChangeContent,
  onChangeSettings,
}: WidgetEditorProps<SocialLinksContent, SocialLinksSettings>) {
  const addSocial = () => {
    const newSocial = {
      id: Math.random().toString(36).slice(2, 9),
      platform: "github" as SocialPlatform,
      url: "https://github.com/",
    };
    onChangeContent({ links: [...content.links, newSocial] });
  };

  const removeSocial = (idx: number) => {
    const updated = content.links.filter((_, i) => i !== idx);
    onChangeContent({ links: updated });
  };

  const updateSocial = (idx: number, patch: Partial<(typeof content.links)[0]>) => {
    const updated = content.links.map((item, i) =>
      i === idx ? { ...item, ...patch } : item
    );
    onChangeContent({ links: updated });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-theme-text-muted">
          Social Accounts ({content.links.length})
        </span>
        <button
          type="button"
          onClick={addSocial}
          className="inline-flex items-center gap-1 text-xs font-semibold text-foreground hover:underline"
        >
          <Plus className="h-3 w-3" />
          Add link
        </button>
      </div>

      <div className="space-y-3">
        {content.links.map((link, idx) => (
          <div
            key={link.id}
            className="rounded-lg border border-border bg-theme-bg-subtle p-3 space-y-2 relative"
          >
            <div className="flex items-center justify-between gap-2">
              <select
                value={link.platform}
                onChange={(e) =>
                  updateSocial(idx, { platform: e.target.value as SocialPlatform })
                }
                className="rounded border border-border bg-background px-2 py-1 text-xs text-foreground focus:outline-none"
              >
                {SOCIAL_PLATFORMS.map((p) => (
                  <option key={p} value={p}>
                    {PLATFORM_META[p].label}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => removeSocial(idx)}
                className="text-theme-text-muted hover:text-red-500 p-1"
                title="Remove link"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>

            <input
              type="text"
              value={link.url}
              onChange={(e) => updateSocial(idx, { url: e.target.value })}
              placeholder="https://..."
              className="w-full rounded border border-border bg-background px-2.5 py-1 text-xs text-foreground focus:outline-none"
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
            Icon Size
          </label>
          <select
            value={settings.size}
            onChange={(e) =>
              onChangeSettings({ size: e.target.value as "small" | "medium" | "large" })
            }
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
          >
            <option value="small">Compact</option>
            <option value="medium">Standard</option>
            <option value="large">Spacious</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
            Display Style
          </label>
          <select
            value={settings.style || "minimal"}
            onChange={(e) =>
              onChangeSettings({ style: e.target.value as "minimal" | "pill" | "card" })
            }
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
          >
            <option value="minimal">Minimal Row</option>
            <option value="pill">Bordered Pills</option>
            <option value="card">Rounded Cards</option>
          </select>
        </div>
      </div>
    </div>
  );
}

function SocialLinksRenderer({
  content,
  settings,
  isEditorPreview,
}: WidgetRendererProps<SocialLinksContent, SocialLinksSettings>) {
  const iconSizeClasses = {
    small: "h-4 w-4",
    medium: "h-[18px] w-[18px]",
    large: "h-5 w-5",
  }[settings.size || "medium"];

  const containerClasses = {
    minimal: "p-2.5 text-theme-text-muted hover:text-theme-text transition-colors rounded-lg hover:bg-theme-bg-subtle",
    pill: "p-2.5 text-theme-text-muted hover:text-theme-text transition-all rounded-full border border-theme-border bg-theme-bg hover:border-theme-text/50",
    card: "p-3 text-theme-text-muted hover:text-theme-text transition-all rounded-xl border border-theme-border bg-theme-bg hover:border-theme-text/50",
  }[settings.style || "minimal"];

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 py-2">
      {content.links.map((link) => {
        const meta = PLATFORM_META[link.platform] || PLATFORM_META.website;
        const Icon = meta.Icon;
        const safeHref =
          link.platform === "email" && !link.url.startsWith("mailto:")
            ? `mailto:${link.url.replace(/^@/, "")}`
            : sanitizeUrl(link.url);

        const iconButton = (
          <div className={containerClasses} title={meta.label}>
            <Icon className={iconSizeClasses} />
            <span className="sr-only">{meta.label}</span>
          </div>
        );

        if (isEditorPreview) {
          return <div key={link.id}>{iconButton}</div>;
        }

        return (
          <a
            key={link.id}
            href={safeHref}
            data-link-label={meta.label}
            target={link.platform === "email" ? undefined : "_blank"}
            rel={link.platform === "email" ? undefined : "noopener noreferrer"}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-text rounded-lg"
          >
            {iconButton}
          </a>
        );
      })}
    </div>
  );
}

export const socialLinksWidget: WidgetDefinition<SocialLinksContent, SocialLinksSettings> = {
  type: "socialLinks",
  name: "Social Links",
  description: "20+ platform icons with accessible tap targets and pill/card styles.",
  category: "social",
  icon: Share2,
  schemaVersion: 1,
  contentSchema: socialLinksContentSchema,
  settingsSchema: socialLinksSettingsSchema,
  defaultContent: {
    links: [
      { id: "s1", platform: "github", url: "https://github.com" },
      { id: "s2", platform: "twitter", url: "https://x.com" },
      { id: "s3", platform: "linkedin", url: "https://linkedin.com" },
      { id: "s4", platform: "email", url: "mailto:hello@example.com" },
    ],
  },
  defaultSettings: {
    size: "medium",
    style: "minimal",
  },
  Editor: SocialLinksEditor,
  Renderer: SocialLinksRenderer,
};
