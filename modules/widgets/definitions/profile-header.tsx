import React from "react";
import { z } from "zod";
import { UserCheck } from "lucide-react";
import type { WidgetDefinition, WidgetEditorProps, WidgetRendererProps } from "../types";
import { sanitizePlainText, sanitizeUrl } from "../security";
import { MediaPicker } from "@/components/media/media-picker";

export const profileHeaderContentSchema = z.object({
  name: z.string().trim().max(100),
  bio: z.string().trim().max(300),
  avatarUrl: z.string().trim().optional(),
  badgeText: z.string().trim().max(50).optional(),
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
}: WidgetRendererProps<ProfileHeaderContent, ProfileHeaderSettings>) {
  const isLeft = settings.align === "left";
  const avatarUrl = sanitizeUrl(content.avatarUrl);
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

  return (
    <div
      className={`w-full py-4 flex flex-col ${
        isLeft ? "items-start text-left" : "items-center text-center"
      }`}
    >
      {content.badgeText && (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-theme-border bg-theme-bg-subtle px-3 py-1 text-xs font-medium text-theme-text-muted mb-4 transition-all">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          {sanitizePlainText(content.badgeText)}
        </span>
      )}

      {/* Avatar Image or Styled Monogram Initials */}
      {avatarUrl && avatarUrl !== "#" ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatarUrl}
          alt={displayName}
          width={128}
          height={128}
          className={`${sizeClasses} rounded-full object-cover mb-4 border border-theme-border shadow-xs`}
        />
      ) : (
        <div
          className={`${sizeClasses} rounded-full border border-theme-border bg-theme-bg-subtle text-theme-text flex items-center justify-center font-display font-medium mb-4 shadow-xs`}
        >
          {initials || "AR"}
        </div>
      )}

      <h1 className="text-[32px] sm:text-[38px] leading-[1.1] tracking-[-0.02em] font-normal font-display text-theme-text pb-0.5">
        {displayName}
      </h1>

      {content.bio && (
        <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-theme-text-muted max-w-lg">
          {sanitizePlainText(content.bio)}
        </p>
      )}
    </div>
  );
}

export const profileHeaderWidget: WidgetDefinition<ProfileHeaderContent, ProfileHeaderSettings> = {
  type: "profileHeader",
  name: "Profile Header",
  description: "Prominent name, avatar, status badge, and biographical summary.",
  category: "profile",
  icon: UserCheck,
  schemaVersion: 1,
  contentSchema: profileHeaderContentSchema,
  settingsSchema: profileHeaderSettingsSchema,
  defaultContent: {
    name: "Alex Rivera",
    bio: "Senior Product Designer & Frontend Engineer building thoughtful interfaces.",
    avatarUrl: "",
    badgeText: "Open to opportunities",
  },
  defaultSettings: {
    align: "center",
    avatarSize: "medium",
  },
  Editor: ProfileHeaderEditor,
  Renderer: ProfileHeaderRenderer,
};
