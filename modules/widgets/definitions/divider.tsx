import React from "react";
import { z } from "zod";
import { Minus } from "lucide-react";
import type { WidgetDefinition, WidgetEditorProps, WidgetRendererProps } from "../types";
import { sanitizePlainText } from "../security";

export const dividerContentSchema = z.object({
  label: z.string().trim().max(40).optional(),
});

export const dividerSettingsSchema = z.object({
  style: z.enum(["blank", "subtle-line", "dashed"]).default("subtle-line"),
  spacing: z.enum(["small", "medium", "large"]).default("medium"),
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
            onChange={(e) =>
              onChangeSettings({
                style: e.target.value as "blank" | "subtle-line" | "dashed",
              })
            }
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
          >
            <option value="subtle-line">Subtle 1px Line</option>
            <option value="dashed">Dashed Line</option>
            <option value="blank">Blank Breathing Space</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
            Spacing
          </label>
          <select
            value={settings.spacing}
            onChange={(e) =>
              onChangeSettings({
                spacing: e.target.value as "small" | "medium" | "large",
              })
            }
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
          >
            <option value="small">Small (16px)</option>
            <option value="medium">Medium (32px)</option>
            <option value="large">Large (48px)</option>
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
  const heightClass = {
    small: "py-2",
    medium: "py-4",
    large: "py-6",
  }[settings.spacing || "medium"];

  const lineStyleClass =
    settings.style === "dashed"
      ? "border-t border-dashed border-theme-border"
      : "border-t border-theme-border";

  if (settings.style === "blank") {
    if (content.label) {
      return (
        <div className={`w-full flex items-center justify-start ${heightClass}`} aria-hidden="true">
          <span className="text-[11px] font-mono uppercase tracking-wider text-theme-text-muted">
            {sanitizePlainText(content.label)}
          </span>
        </div>
      );
    }
    return <div className={`w-full ${heightClass}`} aria-hidden="true" />;
  }

  // Line Style (subtle-line or dashed)
  if (content.label) {
    return (
      <div className={`w-full flex items-center gap-3 ${heightClass}`} aria-hidden="true">
        <div className={`flex-1 ${lineStyleClass}`} />
        <span className="text-[10px] font-mono uppercase tracking-widest text-theme-text-muted px-1 shrink-0">
          {sanitizePlainText(content.label)}
        </span>
        <div className={`flex-1 ${lineStyleClass}`} />
      </div>
    );
  }

  return (
    <div className={`w-full flex items-center ${heightClass}`} aria-hidden="true">
      <hr className={`w-full border-0 ${lineStyleClass}`} />
    </div>
  );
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
    style: "subtle-line",
    spacing: "medium",
  },
  Editor: DividerEditor,
  Renderer: DividerRenderer,
};
