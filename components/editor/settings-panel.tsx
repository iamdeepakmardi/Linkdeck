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
      <div className="flex h-full flex-col items-center justify-center p-8 text-center bg-white text-black">
        <div className="h-12 w-12 rounded-2xl bg-[#FAF8F5] border-2 border-black flex items-center justify-center text-black mb-3 shadow-[2px_2px_0px_0px_#000]">
          <Sliders className="h-5 w-5 stroke-[1.75]" />
        </div>
        <h4 className="text-xs font-mono font-black uppercase tracking-wider text-black">
          No Widget Selected
        </h4>
        <p className="text-xs text-black/50 mt-1.5 max-w-[220px] leading-relaxed">
          Click any block on the canvas to configure its content, layout settings, and visibility.
        </p>
      </div>
    );
  }

  const def = getWidgetDefinition(widget.type);
  if (!def) {
    return (
      <div className="p-6 text-xs font-mono font-black text-black/40 bg-white">
        Unknown widget definition ({widget.type})
      </div>
    );
  }

  const EditorComponent = def.Editor;

  return (
    <div className="flex h-full flex-col bg-white text-black">
      {/* Header: Widget Name + Save Status */}
      <div className="flex items-center justify-between p-4 border-b-2 border-black bg-[#FAF8F5]">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="h-8 w-8 rounded-xl bg-[#FFE600] border-2 border-black flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_#000]">
            <def.icon className="h-4 w-4 text-black stroke-[2]" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-black text-black truncate tracking-tight">
              {def.name}
            </span>
            <span className="text-[10px] font-mono text-black/40 uppercase">
              {def.category}
            </span>
          </div>
        </div>

        <div className="flex items-center shrink-0">
          {saveStatus === "saving" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-black bg-amber-100 text-amber-700 border-2 border-black shadow-[1.5px_1.5px_0px_0px_#000]">
              <Loader2 className="h-3 w-3 animate-spin" />
              Saving
            </span>
          )}
          {saveStatus === "saved" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-black bg-[#A6FAE2] text-black border-2 border-black shadow-[1.5px_1.5px_0px_0px_#000]">
              <Check className="h-3 w-3" />
              Saved
            </span>
          )}
          {saveStatus === "error" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-black bg-[#FF6B8B] text-black border-2 border-black shadow-[1.5px_1.5px_0px_0px_#000]">
              <XCircle className="h-3 w-3" />
              Error
            </span>
          )}
        </div>
      </div>

      {/* Collapsible Sections */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {/* Section 1: Content */}
        <div className="border-2 border-black rounded-2xl overflow-hidden bg-white shadow-[3px_3px_0px_0px_#000]">
          <button
            type="button"
            onClick={() => setContentOpen(!contentOpen)}
            className="w-full flex items-center justify-between p-3.5 text-left bg-[#FAF8F5] border-b-2 border-black hover:bg-[#FFE600] transition-colors duration-140 cursor-pointer"
          >
            <span className="text-xs font-mono font-black uppercase tracking-wider text-black">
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
        <div className="border-2 border-black rounded-2xl overflow-hidden bg-white shadow-[3px_3px_0px_0px_#000]">
          <button
            type="button"
            onClick={() => setAppearanceOpen(!appearanceOpen)}
            className="w-full flex items-center justify-between p-3.5 text-left bg-[#FAF8F5] border-b-2 border-black hover:bg-[#FFE600] transition-colors duration-140 cursor-pointer"
          >
            <span className="text-xs font-mono font-black uppercase tracking-wider text-black">
              Style &amp; Inheritance
            </span>
            <ChevronDown
              className={`h-4 w-4 text-theme-text-muted transition-transform duration-140 ${
                appearanceOpen ? "rotate-0" : "-rotate-90"
              }`}
            />
          </button>
          {appearanceOpen && (
            <div className="p-4 space-y-3 bg-white">
              <div>
                <label className="block text-[11px] font-mono font-black uppercase tracking-wider text-black/50 mb-1.5">
                  Category
                </label>
                <div className="text-xs font-mono font-black text-black px-3 py-2 rounded-xl border-2 border-black/15 bg-[#FAF8F5] capitalize">
                  {def.category}
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-mono font-black uppercase tracking-wider text-black/50 mb-1.5">
                  Theme Adaptivity
                </label>
                <p className="text-xs text-black/50 leading-relaxed bg-[#FAF8F5] p-3 rounded-xl border-2 border-black/15">
                  This widget automatically adapts its typography, corner radius, borders, and colors to your active page theme.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Section 3: Visibility */}
        <div className="border-2 border-black rounded-2xl overflow-hidden bg-white shadow-[3px_3px_0px_0px_#000]">
          <button
            type="button"
            onClick={() => setVisibilityOpen(!visibilityOpen)}
            className="w-full flex items-center justify-between p-3.5 text-left bg-[#FAF8F5] border-b-2 border-black hover:bg-[#FFE600] transition-colors duration-140 cursor-pointer"
          >
            <span className="text-xs font-mono font-black uppercase tracking-wider text-black">
              Visibility &amp; State
            </span>
            <ChevronDown
              className={`h-4 w-4 text-theme-text-muted transition-transform duration-140 ${
                visibilityOpen ? "rotate-0" : "-rotate-90"
              }`}
            />
          </button>
          {visibilityOpen && (
            <div className="p-4 space-y-3 bg-white">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-black text-black">
                    Visible on live page
                  </div>
                  <div className="text-[11px] text-black/50 mt-0.5">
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
