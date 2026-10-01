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
  Plus,
  Trash2,
} from "lucide-react";
import type { WidgetDefinition, WidgetEditorProps, WidgetRendererProps } from "../types";
import { sanitizeUrl } from "../security";

export type SocialPlatform =
  | "github"
  | "twitter"
  | "linkedin"
  | "youtube"
  | "instagram"
  | "email"
  | "website";

const socialItemSchema = z.object({
  id: z.string(),
  platform: z.enum([
    "github",
    "twitter",
    "linkedin",
    "youtube",
    "instagram",
    "email",
    "website",
  ]),
  url: z.string().trim().min(1),
});

export const socialLinksContentSchema = z.object({
  links: z.array(socialItemSchema),
});

export const socialLinksSettingsSchema = z.object({
  size: z.enum(["small", "medium", "large"]).default("medium"),
});

export type SocialLinksContent = z.infer<typeof socialLinksContentSchema>;
export type SocialLinksSettings = z.infer<typeof socialLinksSettingsSchema>;

const PLATFORM_ICONS: Record<SocialPlatform, React.ComponentType<{ className?: string }>> = {
  github: Github,
  twitter: Twitter,
  linkedin: Linkedin,
  youtube: Youtube,
  instagram: Instagram,
  email: Mail,
  website: Globe,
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
          Add profile
        </button>
      </div>

      <div className="space-y-2">
        {content.links.map((item, idx) => (
          <div
            key={item.id}
            className="flex items-center gap-2 rounded-lg border border-border bg-theme-bg-subtle p-2"
          >
            <select
              value={item.platform}
              onChange={(e) =>
                updateSocial(idx, { platform: e.target.value as SocialPlatform })
              }
              className="rounded border border-border bg-background px-2 py-1 text-xs text-foreground focus:outline-none"
            >
              <option value="github">GitHub</option>
              <option value="twitter">X / Twitter</option>
              <option value="linkedin">LinkedIn</option>
              <option value="youtube">YouTube</option>
              <option value="instagram">Instagram</option>
              <option value="email">Email</option>
              <option value="website">Website</option>
            </select>

            <input
              type="text"
              value={item.url}
              onChange={(e) => updateSocial(idx, { url: e.target.value })}
              placeholder="https://..."
              className="flex-1 rounded border border-border bg-background px-2.5 py-1 text-xs text-foreground focus:outline-none"
            />

            <button
              type="button"
              onClick={() => removeSocial(idx)}
              className="text-theme-text-muted hover:text-red-500 p-1"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>

      <div className="pt-2 border-t border-border">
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
          <option value="small">Compact (16px)</option>
          <option value="medium">Standard (18px) — Clean Spec</option>
          <option value="large">Spacious (22px)</option>
        </select>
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

  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5 py-2">
      {content.links.map((link) => {
        const Icon = PLATFORM_ICONS[link.platform] || Globe;
        const safeHref =
          link.platform === "email" && !link.url.startsWith("mailto:")
            ? `mailto:${link.url.replace(/^@/, "")}`
            : sanitizeUrl(link.url);

        const iconButton = (
          <div className="p-3 text-theme-text-muted hover:text-theme-text transition-colors rounded-lg hover:bg-theme-bg-subtle">
            <Icon className={iconSizeClasses} />
            <span className="sr-only">{link.platform}</span>
          </div>
        );

        if (isEditorPreview) {
          return <div key={link.id}>{iconButton}</div>;
        }

        return (
          <a
            key={link.id}
            href={safeHref}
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
  description: "Monochrome icon row with accessible tap targets for socials.",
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
  },
  Editor: SocialLinksEditor,
  Renderer: SocialLinksRenderer,
};
