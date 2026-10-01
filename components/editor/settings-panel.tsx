"use client";

import React from "react";
import type { WidgetInstance } from "@/modules/widgets/types";
import { getWidgetDefinition } from "@/modules/widgets/registry";
import { Check, CheckCircle2, Loader2, Sliders, XCircle } from "lucide-react";

interface SettingsPanelProps {
  widget: WidgetInstance | null;
  saveStatus: "saved" | "saving" | "error";
  onChangeContent: (newContent: Record<string, unknown>) => void;
  onChangeSettings: (newSettings: Record<string, unknown>) => void;
  onClose?: () => void;
}

export function SettingsPanel({
  widget,
  saveStatus,
  onChangeContent,
  onChangeSettings,
}: SettingsPanelProps) {
  if (!widget) {
    return (
      <div className="flex h-full flex-col items-center justify-center p-8 text-center bg-background border-l border-border">
        <div className="h-10 w-10 rounded-full bg-theme-bg-subtle border border-border flex items-center justify-center text-theme-text-muted mb-3">
          <Sliders className="h-4 w-4" />
        </div>
        <h4 className="text-xs font-semibold text-foreground">No Widget Selected</h4>
        <p className="text-[11px] text-theme-text-muted mt-1 max-w-[200px] leading-relaxed">
          Click any widget on the canvas to configure its content, styling, and options.
        </p>
      </div>
    );
  }

  const def = getWidgetDefinition(widget.type);
  if (!def) {
    return (
      <div className="p-6 text-xs text-theme-text-muted bg-background border-l border-border">
        Unknown widget definition ({widget.type})
      </div>
    );
  }

  const EditorComponent = def.Editor;

  return (
    <div className="flex h-full flex-col bg-background border-l border-border">
      {/* Header with Save Status */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-2 min-w-0">
          <div className="h-6 w-6 rounded bg-theme-bg-subtle border border-border flex items-center justify-center shrink-0">
            <def.icon className="h-3 w-3 text-foreground" />
          </div>
          <span className="text-xs font-semibold text-foreground truncate">
            {def.name}
          </span>
        </div>

        {/* Autosave Status Badge */}
        <div className="flex items-center gap-1.5 shrink-0">
          {saveStatus === "saving" && (
            <span className="inline-flex items-center gap-1 text-[10px] text-theme-text-muted font-medium">
              <Loader2 className="h-3 w-3 animate-spin" />
              Saving…
            </span>
          )}
          {saveStatus === "saved" && (
            <span className="inline-flex items-center gap-1 text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
              <Check className="h-3 w-3" />
              Saved
            </span>
          )}
          {saveStatus === "error" && (
            <span className="inline-flex items-center gap-1 text-[10px] text-red-500 font-medium">
              <XCircle className="h-3 w-3" />
              Retry error
            </span>
          )}
        </div>
      </div>

      {/* Editor Fields */}
      <div className="flex-1 overflow-y-auto p-4">
        <EditorComponent
          content={widget.content}
          settings={widget.settings}
          onChangeContent={(partial) => {
            onChangeContent({ ...widget.content, ...partial });
          }}
          onChangeSettings={(partial) => {
            onChangeSettings({ ...widget.settings, ...partial });
          }}
        />
      </div>
    </div>
  );
}
