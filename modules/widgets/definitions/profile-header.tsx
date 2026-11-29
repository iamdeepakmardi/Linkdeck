import React from "react";
import { z } from "zod";
import { BadgeCheck, MapPin, Sparkles, UserCheck } from "lucide-react";
import type { WidgetDefinition, WidgetEditorProps, WidgetRendererProps } from "../types";
import { sanitizePlainText, sanitizeUrl } from "../security";
import { MediaPicker } from "@/components/media/media-picker";

const navTabSchema = z.object({
  id: z.string(),
  label: z.string().trim().min(1).max(32),
  url: z.string().trim().min(1),
});

export const profileHeaderContentSchema = z.object({
  name: z.string().trim().max(100),
  bio: z.string().trim().max(300),
  avatarUrl: z.string().trim().optional(),
  coverUrl: z.string().trim().optional(),
  badgeText: z.string().trim().max(50).optional(),
  location: z.string().trim().max(60).optional(),
  pronouns: z.string().trim().max(30).optional(),
  verified: z.boolean().optional(),
  navTabs: z.array(navTabSchema).optional(),
});

export const profileHeaderSettingsSchema = z.object({
  align: z.enum(["center", "left"]).default("center"),
  avatarSize: z.enum(["small", "medium", "large"]).default("medium"),
});

export type ProfileHeaderContent = z.infer<typeof profileHeaderContentSchema>;
export type ProfileHeaderSettings = z.infer<typeof profileHeaderSettingsSchema>;

function ProfileHeaderEditor({
  content,
  settings,
  onChangeContent,
  onChangeSettings,
}: WidgetEditorProps<ProfileHeaderContent, ProfileHeaderSettings>) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Display Name
        </label>
        <input
          type="text"
          value={content.name}
          onChange={(e) => onChangeContent({ name: e.target.value })}
          placeholder="Your Name"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Bio / Subtitle
        </label>
        <textarea
          rows={2}
          value={content.bio}
          onChange={(e) => onChangeContent({ bio: e.target.value })}
          placeholder="Short bio or tagline..."
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none resize-none"
        />
      </div>

      <MediaPicker
        label="Avatar Image (optional)"
        value={content.avatarUrl || ""}
        onChange={(url) => onChangeContent({ avatarUrl: url })}
      />

      <MediaPicker
        label="Hero Cover Banner (optional)"
        value={content.coverUrl || ""}
        onChange={(url) => onChangeContent({ coverUrl: url })}
      />

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
            Location
          </label>
          <input
            type="text"
            value={content.location || ""}
            onChange={(e) => onChangeContent({ location: e.target.value })}
            placeholder="San Francisco / Remote"
            className="w-full rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs text-foreground"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
            Pronouns
          </label>
          <input
            type="text"
            value={content.pronouns || ""}
            onChange={(e) => onChangeContent({ pronouns: e.target.value })}
            placeholder="they/them"
            className="w-full rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs text-foreground"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Status Badge (optional)
        </label>
        <input
          type="text"
          value={content.badgeText || ""}
          onChange={(e) => onChangeContent({ badgeText: e.target.value })}
          placeholder="Available for work"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
      </div>

      <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-foreground">
        <input
          type="checkbox"
          checked={Boolean(content.verified)}
          onChange={(e) => onChangeContent({ verified: e.target.checked })}
        />
        <span>Show verified badge checkmark</span>
      </label>

      <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
            Alignment
          </label>
          <select
            value={settings.align}
            onChange={(e) => onChangeSettings({ align: e.target.value as "center" | "left" })}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
          >
            <option value="center">Center</option>
            <option value="left">Left</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
            Avatar Size
          </label>
          <select
            value={settings.avatarSize}
            onChange={(e) => onChangeSettings({ avatarSize: e.target.value as "small" | "medium" | "large" })}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
          >
            <option value="small">Small (64px)</option>
            <option value="medium">Medium (96px)</option>
            <option value="large">Large (120px)</option>
          </select>
        </div>
      </div>
    </div>
  );
}

function ProfileHeaderRenderer({
  content,
  settings,
  isEditorPreview,
}: WidgetRendererProps<ProfileHeaderContent, ProfileHeaderSettings>) {
  const isLeft = settings.align === "left";
  const avatarUrl = sanitizeUrl(content.avatarUrl);
  const coverUrl = sanitizeUrl(content.coverUrl);
  const displayName = sanitizePlainText(content.name) || "Your Name";

  const sizeClasses = {
    small: "h-16 w-16 text-lg",
    medium: "h-24 w-24 text-2xl",
    large: "h-28 w-28 sm:h-32 sm:w-32 text-3xl",
  }[settings.avatarSize || "medium"];

  const initials = displayName
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const hasCover = Boolean(coverUrl && coverUrl !== "#");

  return (
    <div className="w-full">
      {hasCover && (
        <div className="w-full h-36 sm:h-44 rounded-[var(--radius,12px)] overflow-hidden border border-theme-border bg-theme-bg-subtle mb-[-44px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={coverUrl}
            alt={`${displayName} cover banner`}
            className="h-full w-full object-cover"
          />
        </div>
      )}

      <div
        className={`w-full py-4 flex flex-col relative z-10 ${
          isLeft ? "items-start text-left" : "items-center text-center"
        } ${hasCover && isLeft ? "pl-4" : ""}`}
      >
        {content.badgeText && !hasCover && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-theme-border bg-theme-bg-subtle px-3 py-1 text-xs font-medium text-theme-text-muted mb-4 transition-all">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {sanitizePlainText(content.badgeText)}
          </span>
        )}

        {avatarUrl && avatarUrl !== "#" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={avatarUrl}
            alt={displayName}
            width={128}
            height={128}
            className={`${sizeClasses} rounded-full object-cover mb-4 border-2 border-theme-bg shadow-xs ring-1 ring-theme-border`}
          />
        ) : (
          <div
            className={`${sizeClasses} rounded-full border-2 border-theme-bg ring-1 ring-theme-border bg-theme-bg-subtle text-theme-text flex items-center justify-center font-display font-medium mb-4 shadow-xs`}
          >
            {initials || "AR"}
          </div>
        )}

        {content.badgeText && hasCover && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-theme-border bg-theme-bg-subtle px-3 py-1 text-xs font-medium text-theme-text-muted mb-3">
            <Sparkles className="h-3 w-3 text-theme-accent" />
            {sanitizePlainText(content.badgeText)}
          </span>
        )}

        <div className="inline-flex items-center gap-2">
          <h1 className="text-[32px] sm:text-[38px] leading-[1.1] tracking-[-0.02em] font-normal font-display text-theme-text pb-0.5">
            {displayName}
          </h1>
          {content.verified && (
            <BadgeCheck
              className="h-5 w-5 text-theme-accent shrink-0"
              aria-label="Verified profile"
            />
          )}
        </div>

        {(content.location || content.pronouns) && (
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-theme-text-muted">
            {content.location && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {sanitizePlainText(content.location)}
              </span>
            )}
            {content.pronouns && (
              <span className="rounded-full border border-theme-border bg-theme-bg-subtle px-2 py-0.5 text-[11px]">
                {sanitizePlainText(content.pronouns)}
              </span>
            )}
          </div>
        )}

        {content.bio && (
          <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-theme-text-muted max-w-lg">
            {sanitizePlainText(content.bio)}
          </p>
        )}

        {content.navTabs && content.navTabs.length > 0 && (
          <nav className="mt-4 flex flex-wrap gap-2">
            {content.navTabs.map((tab) =>
              isEditorPreview ? (
                <span
                  key={tab.id}
                  className="rounded-full border border-theme-border bg-theme-bg-subtle px-3 py-1 text-xs font-medium text-theme-text"
                >
                  {sanitizePlainText(tab.label)}
                </span>
              ) : (
                <a
                  key={tab.id}
                  href={sanitizeUrl(tab.url)}
                  className="rounded-full border border-theme-border bg-theme-bg-subtle px-3 py-1 text-xs font-medium text-theme-text hover:border-theme-text/50 transition"
                >
                  {sanitizePlainText(tab.label)}
                </a>
              )
            )}
          </nav>
        )}
      </div>
    </div>
  );
}

export const profileHeaderWidget: WidgetDefinition<ProfileHeaderContent, ProfileHeaderSettings> = {
  type: "profileHeader",
  name: "Profile Header",
  description: "Hero cover banner, avatar, verified badge, location, and bio.",
  category: "profile",
  icon: UserCheck,
  schemaVersion: 1,
  contentSchema: profileHeaderContentSchema,
  settingsSchema: profileHeaderSettingsSchema,
  defaultContent: {
    name: "Alex Rivera",
    bio: "Senior Product Designer & Frontend Engineer building thoughtful interfaces.",
    avatarUrl: "",
    coverUrl: "",
    badgeText: "Open to opportunities",
    location: "",
    pronouns: "",
    verified: false,
  },
  defaultSettings: {
    align: "center",
    avatarSize: "medium",
  },
  Editor: ProfileHeaderEditor,
  Renderer: ProfileHeaderRenderer,
};
