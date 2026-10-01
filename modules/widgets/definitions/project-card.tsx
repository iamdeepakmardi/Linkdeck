import React from "react";
import { z } from "zod";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import type { WidgetDefinition, WidgetEditorProps, WidgetRendererProps } from "../types";
import { sanitizePlainText, sanitizeUrl } from "../security";
import { MediaPicker } from "@/components/media/media-picker";

export const projectCardContentSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(100),
  description: z.string().trim().max(300),
  url: z.string().trim().min(1, "URL is required"),
  imageUrl: z.string().trim().optional(),
  tags: z.string().trim().max(100).optional(),
});

export const projectCardSettingsSchema = z.object({
  layout: z.enum(["cover", "compact"]).default("cover"),
});

export type ProjectCardContent = z.infer<typeof projectCardContentSchema>;
export type ProjectCardSettings = z.infer<typeof projectCardSettingsSchema>;

function ProjectCardEditor({
  content,
  settings,
  onChangeContent,
  onChangeSettings,
}: WidgetEditorProps<ProjectCardContent, ProjectCardSettings>) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Project Name
        </label>
        <input
          type="text"
          value={content.title}
          onChange={(e) => onChangeContent({ title: e.target.value })}
          placeholder="Hyperbase"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Project URL
        </label>
        <input
          type="url"
          value={content.url}
          onChange={(e) => onChangeContent({ url: e.target.value })}
          placeholder="https://github.com/..."
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Description
        </label>
        <textarea
          rows={3}
          value={content.description}
          onChange={(e) => onChangeContent({ description: e.target.value })}
          placeholder="Fast edge database proxy with global cache..."
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none resize-none"
        />
      </div>

      <MediaPicker
        label="Cover Image (optional)"
        value={content.imageUrl || ""}
        onChange={(url) => onChangeContent({ imageUrl: url })}
      />

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Tags (comma separated)
        </label>
        <input
          type="text"
          value={content.tags || ""}
          onChange={(e) => onChangeContent({ tags: e.target.value })}
          placeholder="TypeScript, Next.js, Postgres"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
      </div>

      <div className="pt-2 border-t border-border">
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Card Style
        </label>
        <select
          value={settings.layout}
          onChange={(e) =>
            onChangeSettings({ layout: e.target.value as "cover" | "compact" })
          }
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
        >
          <option value="cover">Featured with Cover Image</option>
          <option value="compact">Compact Row Card</option>
        </select>
      </div>
    </div>
  );
}

function ProjectCardRenderer({
  content,
  settings,
  isEditorPreview,
}: WidgetRendererProps<ProjectCardContent, ProjectCardSettings>) {
  const safeUrl = sanitizeUrl(content.url);
  const safeImg = sanitizeUrl(content.imageUrl);
  const tagList = content.tags
    ? content.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  const isCompact = settings.layout === "compact";

  const cardElement = (
    <article className="group overflow-hidden rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg hover:border-theme-text/60 transition-all duration-140 ease-out shadow-xs">
      {!isCompact && safeImg && safeImg !== "#" && (
        <div className="aspect-[16/9] w-full overflow-hidden bg-theme-bg-subtle border-b border-theme-border">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={safeImg}
            alt={content.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-102"
          />
        </div>
      )}

      <div className={`p-5 ${isCompact && safeImg && safeImg !== "#" ? "flex items-start gap-4" : ""}`}>
        {isCompact && safeImg && safeImg !== "#" && (
          <div className="h-16 w-16 shrink-0 rounded-lg overflow-hidden border border-theme-border bg-theme-bg-subtle">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={safeImg}
              alt={content.title}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 mb-1.5">
            <h4 className="text-base font-semibold text-theme-text group-hover:text-theme-text transition-colors">
              {sanitizePlainText(content.title)}
            </h4>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-theme-text-muted transition-transform duration-140 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-theme-text" />
          </div>

          <p className="text-sm leading-relaxed text-theme-text-muted mb-3.5 line-clamp-3">
            {sanitizePlainText(content.description)}
          </p>

          {tagList.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {tagList.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-theme-border bg-theme-bg-subtle px-2 py-0.5 text-[10px] font-medium text-theme-text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );

  if (isEditorPreview) {
    return <div className="w-full">{cardElement}</div>;
  }

  return (
    <a
      href={safeUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-text rounded-[var(--radius,12px)]"
    >
      {cardElement}
    </a>
  );
}

export const projectCardWidget: WidgetDefinition<ProjectCardContent, ProjectCardSettings> = {
  type: "projectCard",
  name: "Project Card",
  description: "Showcase case studies and repositories with cover image, tags, and link.",
  category: "content",
  icon: FolderGit2,
  schemaVersion: 1,
  contentSchema: projectCardContentSchema,
  settingsSchema: projectCardSettingsSchema,
  defaultContent: {
    title: "Hyperbase Edge Proxy",
    description: "High-performance distributed database proxy with edge connection pooling and sub-millisecond cache.",
    url: "https://github.com/example/hyperbase",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    tags: "TypeScript, Edge, Postgres",
  },
  defaultSettings: {
    layout: "cover",
  },
  Editor: ProjectCardEditor,
  Renderer: ProjectCardRenderer,
};
