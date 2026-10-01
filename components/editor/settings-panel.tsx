"use client";

import React, { useState } from "react";
import type { WidgetInstance } from "@/modules/widgets/types";
import { getWidgetDefinition } from "@/modules/widgets/registry";
import { Check, ChevronDown, Eye, EyeOff, Loader2, Sliders, XCircle, Sparkles } from "lucide-react";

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
  const [appearanceOpen, setAppearanceOpen] = useState(true);
  const [visibilityOpen, setVisibilityOpen] = useState(true);

  if (!widget) {
    return (
      <div className="flex h-full flex-col items-center justify-center p-8 text-center bg-background text-foreground">
        <div className="h-12 w-12 rounded-2xl bg-muted/50 border border-border flex items-center justify-center text-foreground mb-3">
          <Sliders className="h-5 w-5 stroke-[1.75]" />
        </div>
        <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground">
          No Widget Selected
        </h4>
        <p className="text-xs text-theme-text-muted mt-1.5 max-w-[220px] leading-relaxed">
          Click any block on the canvas to configure its content, layout settings, and visibility.
        </p>
      </div>
    );
  }

  const def = getWidgetDefinition(widget.type);
  if (!def) {
    return (
      <div className="p-6 text-xs font-mono text-theme-text-muted bg-background">
        Unknown widget definition ({widget.type})
      </div>
    );
  }

  const EditorComponent = def.Editor;

  return (
    <div className="flex h-full flex-col bg-background text-foreground">
      {/* Header with Widget Name & Save Status Pill */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-muted/10">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="h-8 w-8 rounded-xl bg-muted/60 border border-border flex items-center justify-center shrink-0">
            <def.icon className="h-4 w-4 text-foreground stroke-[2]" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-bold text-foreground truncate tracking-tight">
              {def.name}
            </span>
            <span className="text-[10px] font-mono text-theme-text-muted uppercase">
              {def.category}
            </span>
          </div>
        </div>

        {/* Right-Aligned Save Status Pill */}
        <div className="flex items-center shrink-0">
          {saveStatus === "saving" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
              <Loader2 className="h-3 w-3 animate-spin" />
              Saving
            </span>
          )}
          {saveStatus === "saved" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <Check className="h-3 w-3" />
              Saved
            </span>
          )}
          {saveStatus === "error" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20">
              <XCircle className="h-3 w-3" />
              Error
            </span>
          )}
        </div>
      </div>

      {/* Collapsible Sections Accordion in Clean Cards */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {/* Section 1: Content (Open by default) */}
        <div className="border border-border rounded-2xl overflow-hidden bg-background shadow-xs">
          <button
            type="button"
            onClick={() => setContentOpen(!contentOpen)}
            className="w-full flex items-center justify-between p-3.5 text-left bg-muted/20 border-b border-border/60 hover:bg-muted/40 transition-colors duration-140 cursor-pointer"
          >
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-foreground">
              Content Settings
            </span>
            <ChevronDown
              className={`h-4 w-4 text-theme-text-muted transition-transform duration-140 ${
                contentOpen ? "rotate-0" : "-rotate-90"
              }`}
            />
          </button>
          {contentOpen && (
            <div className="p-4 space-y-4 text-xs">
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

        {/* Section 2: Style & Appearance */}
        <div className="border border-border rounded-2xl overflow-hidden bg-background shadow-xs">
          <button
            type="button"
            onClick={() => setAppearanceOpen(!appearanceOpen)}
            className="w-full flex items-center justify-between p-3.5 text-left bg-muted/20 border-b border-border/60 hover:bg-muted/40 transition-colors duration-140 cursor-pointer"
          >
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-foreground">
              Style &amp; Inheritance
            </span>
            <ChevronDown
              className={`h-4 w-4 text-theme-text-muted transition-transform duration-140 ${
                appearanceOpen ? "rotate-0" : "-rotate-90"
              }`}
            />
          </button>
          {appearanceOpen && (
            <div className="p-4 space-y-3 bg-background">
              <div>
                <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-theme-text-muted mb-1.5">
                  Category
                </label>
                <div className="text-xs font-mono font-medium text-foreground px-3 py-2 rounded-xl border border-border bg-muted/30 capitalize">
                  {def.category}
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-theme-text-muted mb-1.5">
                  Theme Adaptivity
                </label>
                <p className="text-xs text-theme-text-muted leading-relaxed bg-muted/30 p-3 rounded-xl border border-border">
                  This widget automatically adapts its typography, corner radius, borders, and colors to your active page theme.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Section 3: Visibility & Actions */}
        <div className="border border-border rounded-2xl overflow-hidden bg-background shadow-xs">
          <button
            type="button"
            onClick={() => setVisibilityOpen(!visibilityOpen)}
            className="w-full flex items-center justify-between p-3.5 text-left bg-muted/20 border-b border-border/60 hover:bg-muted/40 transition-colors duration-140 cursor-pointer"
          >
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-foreground">
              Visibility &amp; State
            </span>
            <ChevronDown
              className={`h-4 w-4 text-theme-text-muted transition-transform duration-140 ${
                visibilityOpen ? "rotate-0" : "-rotate-90"
              }`}
            />
          </button>
          {visibilityOpen && (
            <div className="p-4 space-y-3 bg-background">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-foreground">
                    Visible on live page
                  </div>
                  <div className="text-[11px] text-theme-text-muted mt-0.5">
                    {widget.enabled ? "Visible to public visitors." : "Hidden from your published page."}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleVisibility?.(!widget.enabled)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border border-border transition-colors duration-140 ease-out focus:outline-none ${
                    widget.enabled ? "bg-emerald-500" : "bg-muted"
                  }`}
                  aria-label="Toggle widget visibility"
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition duration-140 ease-out ${
                      widget.enabled ? "translate-x-5" : "translate-x-0.5"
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
