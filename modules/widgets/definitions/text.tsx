import React from "react";
import { z } from "zod";
import { AlignLeft } from "lucide-react";
import type { WidgetDefinition, WidgetEditorProps, WidgetRendererProps } from "../types";
import { sanitizePlainText } from "../security";

export const textContentSchema = z.object({
  heading: z.string().trim().max(100).optional(),
  body: z.string().trim().max(1500),
});

export const textSettingsSchema = z.object({
  align: z.enum(["left", "center"]).default("left"),
  style: z.enum(["plain", "callout"]).default("plain"),
});

export type TextContent = z.infer<typeof textContentSchema>;
export type TextSettings = z.infer<typeof textSettingsSchema>;

function TextEditor({
  content,
  settings,
  onChangeContent,
  onChangeSettings,
}: WidgetEditorProps<TextContent, TextSettings>) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Heading (optional)
        </label>
        <input
          type="text"
          value={content.heading || ""}
          onChange={(e) => onChangeContent({ heading: e.target.value })}
          placeholder="About My Work"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Body Text
        </label>
        <textarea
          rows={5}
          value={content.body}
          onChange={(e) => onChangeContent({ body: e.target.value })}
          placeholder="Write your story, project overview, or announcement..."
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none resize-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
            Alignment
          </label>
          <select
            value={settings.align}
            onChange={(e) => onChangeSettings({ align: e.target.value as "left" | "center" })}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
          >
            <option value="left">Left</option>
            <option value="center">Center</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
            Card Style
          </label>
          <select
            value={settings.style}
            onChange={(e) => onChangeSettings({ style: e.target.value as "plain" | "callout" })}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
          >
            <option value="plain">Clean Text</option>
            <option value="callout">Callout Card</option>
          </select>
        </div>
      </div>
    </div>
  );
}

function TextRenderer({
  content,
  settings,
}: WidgetRendererProps<TextContent, TextSettings>) {
  const isCenter = settings.align === "center";
  const isCallout = settings.style === "callout";

  return (
    <div
      className={`w-full ${
        isCallout
          ? "rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg-subtle/80 p-5 shadow-xs"
          : "py-2"
      } ${isCenter ? "text-center" : "text-left"}`}
    >
      {content.heading && (
        <h3 className="text-xl sm:text-2xl font-normal font-display tracking-tight text-theme-text mb-2 pb-0.5">
          {sanitizePlainText(content.heading)}
        </h3>
      )}

      <p className="text-sm sm:text-[15px] leading-[1.65] text-theme-text-muted whitespace-pre-line">
        {sanitizePlainText(content.body)}
      </p>
    </div>
  );
}

export const textWidget: WidgetDefinition<TextContent, TextSettings> = {
  type: "text",
  name: "Text Block",
  description: "Share your bio, statement, or announcements with clean typography.",
  category: "content",
  icon: AlignLeft,
  schemaVersion: 1,
  contentSchema: textContentSchema,
  settingsSchema: textSettingsSchema,
  defaultContent: {
    heading: "Intentional Design",
    body: "I believe great software is calm, fast, and does what it says on the box. Currently exploring edge compute and minimalist component systems.",
  },
  defaultSettings: {
    align: "left",
    style: "plain",
  },
  Editor: TextEditor,
  Renderer: TextRenderer,
};
