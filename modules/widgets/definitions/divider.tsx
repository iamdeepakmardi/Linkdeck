import React from "react";
import { z } from "zod";
import { Minus } from "lucide-react";
import type { WidgetDefinition, WidgetEditorProps, WidgetRendererProps } from "../types";

export const dividerContentSchema = z.object({
  label: z.string().trim().max(40).optional(),
});

export const dividerSettingsSchema = z.object({
  style: z.enum(["blank", "subtle-line"]).default("blank"),
  spacing: z.enum(["medium", "large"]).default("large"),
});

export type DividerContent = z.infer<typeof dividerContentSchema>;
export type DividerSettings = z.infer<typeof dividerSettingsSchema>;

function DividerEditor({
  content,
  settings,
  onChangeContent,
  onChangeSettings,
}: WidgetEditorProps<DividerContent, DividerSettings>) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Center Label (optional)
        </label>
        <input
          type="text"
          value={content.label || ""}
          onChange={(e) => onChangeContent({ label: e.target.value })}
          placeholder="e.g. Featured Works"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
      </div>

      <div className="space-y-3 pt-2 border-t border-border">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
            Visual Style
          </label>
          <select
            value={settings.style}
            onChange={(e) => onChangeSettings({ style: e.target.value as "blank" | "subtle-line" })}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
          >
            <option value="blank">Blank Space (Clean Theme Default)</option>
            <option value="subtle-line">Subtle 1px Line</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
            Height / Spacing
          </label>
          <select
            value={settings.spacing}
            onChange={(e) => onChangeSettings({ spacing: e.target.value as "medium" | "large" })}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
          >
            <option value="medium">Medium (24px)</option>
            <option value="large">Large (48px — Clean Spec)</option>
          </select>
        </div>
      </div>
    </div>
  );
}

function DividerRenderer({
  content,
  settings,
}: WidgetRendererProps<DividerContent, DividerSettings>) {
  const heightClass = settings.spacing === "medium" ? "py-3" : "py-6";

  if (settings.style === "subtle-line") {
    return (
      <div className={`w-full flex items-center gap-3 ${heightClass}`}>
        <div className="h-[1px] flex-1 bg-theme-border" />
        {content.label && (
          <span className="text-[11px] font-semibold uppercase tracking-wider text-theme-text-muted px-2">
            {content.label}
          </span>
        )}
        <div className="h-[1px] flex-1 bg-theme-border" />
      </div>
    );
  }

  // Blank space
  return <div className={`w-full ${heightClass}`} aria-hidden="true" />;
}

export const dividerWidget: WidgetDefinition<DividerContent, DividerSettings> = {
  type: "divider",
  name: "Divider",
  description: "Add intentional breathing room or a subtle section boundary.",
  category: "layout",
  icon: Minus,
  schemaVersion: 1,
  contentSchema: dividerContentSchema,
  settingsSchema: dividerSettingsSchema,
  defaultContent: {
    label: "",
  },
  defaultSettings: {
    style: "blank",
    spacing: "large",
  },
  Editor: DividerEditor,
  Renderer: DividerRenderer,
};
