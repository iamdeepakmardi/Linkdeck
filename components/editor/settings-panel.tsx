"use client";

import React, { useState } from "react";
import type { WidgetInstance } from "@/modules/widgets/types";
import { getWidgetDefinition } from "@/modules/widgets/registry";
import { Check, ChevronDown, Loader2, Sliders, XCircle } from "lucide-react";

interface SettingsPanelProps {
  widget: WidgetInstance | null;
  saveStatus: "saved" | "saving" | "error";
  onChangeContent: (newContent: Record<string, unknown>) => void;
  onChangeSettings: (newSettings: Record<string, unknown>) => void;
  onToggleVisibility?: (enabled: boolean) => void;
  onClose?: () => void;
}

export function SettingsPanel({
  widget,
  saveStatus,
  onChangeContent,
  onChangeSettings,
  onToggleVisibility,
}: SettingsPanelProps) {
  const [contentOpen, setContentOpen] = useState(true);
  const [appearanceOpen, setAppearanceOpen] = useState(false);
  const [visibilityOpen, setVisibilityOpen] = useState(false);

  if (!widget) {
    return (
      <div className="flex h-full flex-col items-center justify-center p-8 text-center bg-background border-l border-border">
        <div className="h-10 w-10 rounded-full bg-theme-bg-subtle border border-border flex items-center justify-center text-theme-text-muted mb-3">
          <Sliders className="h-4 w-4" />
        </div>
        <h4 className="text-xs font-mono uppercase tracking-wider text-foreground">No Widget Selected</h4>
        <p className="text-[11px] text-theme-text-muted mt-1.5 max-w-[200px] leading-relaxed">
          Select a widget on the canvas to configure its content, styling, and visibility.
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
      {/* Header with Widget Name & Right-Aligned Saved Pill */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-2 min-w-0">
          <div className="h-6 w-6 rounded bg-theme-bg-subtle border border-border flex items-center justify-center shrink-0">
            <def.icon className="h-3.5 w-3.5 text-foreground" />
          </div>
          <span className="text-xs font-medium text-foreground truncate">
            {def.name}
          </span>
        </div>

        {/* Right-Aligned "Saved" Pill */}
        <div className="flex items-center shrink-0">
          {saveStatus === "saving" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-theme-bg-subtle border border-border text-theme-text-muted">
              <Loader2 className="h-3 w-3 animate-spin" />
              Saving…
            </span>
          )}
          {saveStatus === "saved" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400">
              <Check className="h-3 w-3" />
              Saved
            </span>
          )}
          {saveStatus === "error" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-red-500/10 border border-red-500/20 text-red-500">
              <XCircle className="h-3 w-3" />
              Retry error
            </span>
          )}
        </div>
      </div>

      {/* Collapsible Sections Accordion */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Section 1: Content (Open by default) */}
        <div className="border border-border rounded-xl overflow-hidden bg-background">
          <button
            type="button"
            onClick={() => setContentOpen(!contentOpen)}
            className="w-full flex items-center justify-between p-3.5 text-left bg-theme-bg-subtle/40 hover:bg-theme-bg-subtle/80 transition-colors duration-140 ease-out"
          >
            <span className="text-xs font-mono uppercase tracking-wider text-theme-text-muted">
              Content
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 text-theme-text-muted transition-transform duration-140 ease-out ${
                contentOpen ? "rotate-0" : "-rotate-90"
              }`}
            />
          </button>
          {contentOpen && (
            <div className="p-3.5 border-t border-border space-y-4">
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
          )}
        </div>

        {/* Section 2: Appearance (Collapsed by default) */}
        <div className="border border-border rounded-xl overflow-hidden bg-background">
          <button
            type="button"
            onClick={() => setAppearanceOpen(!appearanceOpen)}
            className="w-full flex items-center justify-between p-3.5 text-left bg-theme-bg-subtle/40 hover:bg-theme-bg-subtle/80 transition-colors duration-140 ease-out"
          >
            <span className="text-xs font-mono uppercase tracking-wider text-theme-text-muted">
              Appearance
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 text-theme-text-muted transition-transform duration-140 ease-out ${
                appearanceOpen ? "rotate-0" : "-rotate-90"
              }`}
            />
          </button>
          {appearanceOpen && (
            <div className="p-3.5 border-t border-border space-y-3">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-theme-text-muted mb-2">
                  Category
                </label>
                <div className="text-xs font-mono text-foreground px-3 py-2 rounded-lg border border-border bg-theme-bg-subtle/30 capitalize">
                  {def.category}
                </div>
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-theme-text-muted mb-2">
                  Tokens Inherited
                </label>
                <p className="text-[11px] text-theme-text-muted leading-relaxed">
                  Automatically inherits theme display serif, sans typography, and rounded radius tokens.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Section 3: Visibility (Collapsed by default, per spec) */}
        <div className="border border-border rounded-xl overflow-hidden bg-background">
          <button
            type="button"
            onClick={() => setVisibilityOpen(!visibilityOpen)}
            className="w-full flex items-center justify-between p-3.5 text-left bg-theme-bg-subtle/40 hover:bg-theme-bg-subtle/80 transition-colors duration-140 ease-out"
          >
            <span className="text-xs font-mono uppercase tracking-wider text-theme-text-muted">
              Visibility
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 text-theme-text-muted transition-transform duration-140 ease-out ${
                visibilityOpen ? "rotate-0" : "-rotate-90"
              }`}
            />
          </button>
          {visibilityOpen && (
            <div className="p-3.5 border-t border-border space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-medium text-foreground">Visible on page</div>
                  <div className="text-[11px] text-theme-text-muted mt-0.5">
                    {widget.enabled ? "Visible on your public page." : "Hidden from public visitors."}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleVisibility?.(!widget.enabled)}
                  className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-140 ease-out focus:outline-none ${
                    widget.enabled ? "bg-foreground" : "bg-border"
                  }`}
                  aria-label="Toggle widget visibility"
                >
                  <span
                    className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-background transition duration-140 ease-out ${
                      widget.enabled ? "translate-x-4" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
