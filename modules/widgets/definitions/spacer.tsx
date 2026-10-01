import React from "react";
import { z } from "zod";
import { MoveVertical } from "lucide-react";
import type { WidgetDefinition, WidgetEditorProps, WidgetRendererProps } from "../types";

export const spacerContentSchema = z.object({});

export const spacerSettingsSchema = z.object({
  height: z.enum(["small", "medium", "large", "xlarge"]).default("medium"),
});

export type SpacerContent = z.infer<typeof spacerContentSchema>;
export type SpacerSettings = z.infer<typeof spacerSettingsSchema>;

const HEIGHT_MAP = {
  small: "h-4", // 16px
  medium: "h-8", // 32px
  large: "h-12", // 48px
  xlarge: "h-16", // 64px
};

function SpacerEditor({
  settings,
  onChangeSettings,
}: WidgetEditorProps<SpacerContent, SpacerSettings>) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Spacing Height
        </label>
        <select
          value={settings.height}
          onChange={(e) =>
            onChangeSettings({
              height: e.target.value as "small" | "medium" | "large" | "xlarge",
            })
          }
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
        >
          <option value="small">Small (16px)</option>
          <option value="medium">Medium (32px)</option>
          <option value="large">Large (48px — Clean Spec)</option>
          <option value="xlarge">Extra Large (64px)</option>
        </select>
      </div>
    </div>
  );
}

function SpacerRenderer({ settings }: WidgetRendererProps<SpacerContent, SpacerSettings>) {
  const heightClass = HEIGHT_MAP[settings.height || "medium"];
  return <div className={`w-full ${heightClass}`} aria-hidden="true" />;
}

export const spacerWidget: WidgetDefinition<SpacerContent, SpacerSettings> = {
  type: "spacer",
  name: "Spacer",
  description: "Flexible vertical spacing between widgets.",
  category: "layout",
  icon: MoveVertical,
  schemaVersion: 1,
  contentSchema: spacerContentSchema,
  settingsSchema: spacerSettingsSchema,
  defaultContent: {},
  defaultSettings: {
    height: "medium",
  },
  Editor: SpacerEditor,
  Renderer: SpacerRenderer,
};
