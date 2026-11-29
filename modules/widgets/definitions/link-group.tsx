import React from "react";
import { z } from "zod";
import { ChevronRight, FolderTree, Plus, Trash2 } from "lucide-react";
import type { WidgetDefinition, WidgetEditorProps, WidgetRendererProps } from "../types";
import { sanitizePlainText, sanitizeUrl } from "../security";

const linkItemSchema = z.object({
  id: z.string(),
  title: z.string().trim().min(1),
  url: z.string().trim().min(1),
  subtitle: z.string().trim().optional(),
});

export const linkGroupContentSchema = z.object({
  groupTitle: z.string().trim().max(80).optional(),
  links: z.array(linkItemSchema).min(1),
});

export const linkGroupSettingsSchema = z.object({
  layout: z.enum(["stack", "grid"]).default("stack"),
});

export type LinkGroupContent = z.infer<typeof linkGroupContentSchema>;
export type LinkGroupSettings = z.infer<typeof linkGroupSettingsSchema>;

function LinkGroupEditor({
  content,
  settings,
  onChangeContent,
  onChangeSettings,
}: WidgetEditorProps<LinkGroupContent, LinkGroupSettings>) {
  const addLink = () => {
    const newLink = {
      id: Math.random().toString(36).slice(2, 9),
      title: "New Resource",
      url: "https://",
      subtitle: "",
    };
    onChangeContent({ links: [...content.links, newLink] });
  };

  const removeLink = (index: number) => {
    if (content.links.length <= 1) return;
    const updated = content.links.filter((_, i) => i !== index);
    onChangeContent({ links: updated });
  };

  const updateLink = (index: number, patch: Partial<(typeof content.links)[0]>) => {
    const updated = content.links.map((link, i) =>
      i === index ? { ...link, ...patch } : link
    );
    onChangeContent({ links: updated });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Group Header Title (optional)
        </label>
        <input
          type="text"
          value={content.groupTitle || ""}
          onChange={(e) => onChangeContent({ groupTitle: e.target.value })}
          placeholder="Projects & Work"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-theme-text-muted">
            Group Links ({content.links.length})
          </span>
          <button
            type="button"
            onClick={addLink}
            className="inline-flex items-center gap-1 text-xs font-semibold text-foreground hover:underline"
          >
            <Plus className="h-3 w-3" />
            Add link
          </button>
        </div>

        {content.links.map((link, idx) => (
          <div
            key={link.id}
            className="rounded-lg border border-border bg-theme-bg-subtle p-3 space-y-2 relative"
          >
            <div className="flex items-center justify-between gap-2">
              <input
                type="text"
                value={link.title}
                onChange={(e) => updateLink(idx, { title: e.target.value })}
                placeholder="Link Title"
                className="w-full rounded border border-border bg-background px-2.5 py-1 text-xs text-foreground focus:outline-none font-medium"
              />
              {content.links.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeLink(idx)}
                  className="text-theme-text-muted hover:text-red-500 p-1"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <input
              type="text"
              value={link.url}
              onChange={(e) => updateLink(idx, { url: e.target.value })}
              placeholder="https://..."
              className="w-full rounded border border-border bg-background px-2.5 py-1 text-xs text-foreground focus:outline-none"
            />

            <input
              type="text"
              value={link.subtitle || ""}
              onChange={(e) => updateLink(idx, { subtitle: e.target.value })}
              placeholder="Subtitle (optional)"
              className="w-full rounded border border-border bg-background px-2.5 py-1 text-xs text-foreground focus:outline-none"
            />
          </div>
        ))}
      </div>

      <div className="pt-2 border-t border-border">
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Layout Arrangement
        </label>
        <select
          value={settings.layout}
          onChange={(e) => onChangeSettings({ layout: e.target.value as "stack" | "grid" })}
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
        >
          <option value="stack">Vertical Stack (Standard)</option>
          <option value="grid">2-Column Grid</option>
        </select>
      </div>
    </div>
  );
}

function LinkGroupRenderer({
  content,
  settings,
  isEditorPreview,
}: WidgetRendererProps<LinkGroupContent, LinkGroupSettings>) {
  const isGrid = settings.layout === "grid";

  return (
    <div className="w-full space-y-3">
      {content.groupTitle && (
        <h3 className="text-xs font-mono uppercase tracking-wider text-theme-text-muted px-1">
          {sanitizePlainText(content.groupTitle)}
        </h3>
      )}

      <div className={isGrid ? "grid grid-cols-1 sm:grid-cols-2 gap-2.5" : "space-y-2.5"}>
        {content.links.map((link) => {
          const safeHref = sanitizeUrl(link.url);
          const item = (
            <div className="group rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg p-3.5 hover:border-theme-text/60 transition-all duration-140 ease-out shadow-xs">
              <div className="flex items-center justify-between gap-2.5">
                <div className="flex flex-col min-w-0">
                  <span className="text-[14px] font-medium text-theme-text truncate group-hover:text-theme-text">
                    {sanitizePlainText(link.title)}
                  </span>
                  {link.subtitle && (
                    <span className="text-xs text-theme-text-muted truncate mt-0.5 leading-relaxed">
                      {sanitizePlainText(link.subtitle)}
                    </span>
                  )}
                </div>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-theme-text-muted group-hover:translate-x-0.5 group-hover:text-theme-text transition-all duration-140" />
              </div>
            </div>
          );

          if (isEditorPreview) {
            return <div key={link.id}>{item}</div>;
          }

          return (
            <a
              key={link.id}
              href={safeHref}
              data-link-label={link.title}
              target="_blank"
              rel="noopener noreferrer"
              className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-text rounded-[var(--radius,12px)]"
            >
              {item}
            </a>
          );
        })}
      </div>
    </div>
  );
}

export const linkGroupWidget: WidgetDefinition<LinkGroupContent, LinkGroupSettings> = {
  type: "linkGroup",
  name: "Link Group",
  description: "Group related links together with optional group header and grid layout.",
  category: "links",
  icon: FolderTree,
  schemaVersion: 1,
  contentSchema: linkGroupContentSchema,
  settingsSchema: linkGroupSettingsSchema,
  defaultContent: {
    groupTitle: "Selected Projects",
    links: [
      {
        id: "lg1",
        title: "Design System Architecture",
        url: "https://example.com/design-system",
        subtitle: "Multi-brand token workflow for modern web apps",
      },
      {
        id: "lg2",
        title: "Cloudflare Edge Framework",
        url: "https://example.com/edge-framework",
        subtitle: "Serverless distributed workers with KV and R2",
      },
    ],
  },
  defaultSettings: {
    layout: "stack",
  },
  Editor: LinkGroupEditor,
  Renderer: LinkGroupRenderer,
};
