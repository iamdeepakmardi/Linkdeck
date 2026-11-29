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
  onChangeLifecycle?: (lifecycle: {
    scheduled_start?: string | null;
    scheduled_end?: string | null;
  }) => void;
  onToggleVisibility?: (enabled: boolean) => void;
  onClose?: () => void;
}

function toDateTimeLocalValue(val?: Date | string | null): string {
  if (!val) return "";
  const d = new Date(val);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export function SettingsPanel({
  widget,
  saveStatus,
  onChangeContent,
  onChangeSettings,
  onChangeLifecycle,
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
                  Bento Grid Width
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(["full", "half"] as const).map((wMode) => {
                    const active = ((widget.settings._width as string) || "full") === wMode;
                    return (
                      <button
                        key={wMode}
                        type="button"
                        onClick={() =>
                          onChangeSettings({
                            ...widget.settings,
                            _width: wMode,
                          })
                        }
                        className={`rounded-xl border-2 px-3 py-2 text-xs font-black uppercase cursor-pointer transition ${
                          active
                            ? "border-black bg-[#FFE600] text-black shadow-[2px_2px_0px_0px_#000]"
                            : "border-black/15 bg-[#FAF8F5] text-black/60 hover:border-black"
                        }`}
                      >
                        {wMode === "full" ? "Full Row" : "Half (2-Col)"}
                      </button>
                    );
                  })}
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
            <div className="p-4 space-y-4 bg-white">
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

              {/* Scheduling Window */}
              <div className="pt-3 border-t border-black/10 space-y-2.5">
                <div className="text-[11px] font-mono font-black uppercase tracking-wider text-black/60">
                  Schedule Window (Optional)
                </div>
                <label className="block space-y-1">
                  <span className="text-[10px] font-mono text-black/60">Go Live At</span>
                  <input
                    type="datetime-local"
                    value={toDateTimeLocalValue(widget.scheduled_start)}
                    onChange={(e) =>
                      onChangeLifecycle?.({
                        scheduled_start: e.target.value
                          ? new Date(e.target.value).toISOString()
                          : null,
                      })
                    }
                    className="w-full rounded-lg border border-black/20 bg-[#FAF8F5] px-2.5 py-1.5 text-xs font-mono text-black"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-[10px] font-mono text-black/60">Expire At</span>
                  <input
                    type="datetime-local"
                    value={toDateTimeLocalValue(widget.scheduled_end)}
                    onChange={(e) =>
                      onChangeLifecycle?.({
                        scheduled_end: e.target.value
                          ? new Date(e.target.value).toISOString()
                          : null,
                      })
                    }
                    className="w-full rounded-lg border border-black/20 bg-[#FAF8F5] px-2.5 py-1.5 text-xs font-mono text-black"
                  />
                </label>
              </div>

              {/* Link / Content Gate */}
              <div className="pt-3 border-t border-black/10 space-y-2.5">
                <div className="text-[11px] font-mono font-black uppercase tracking-wider text-black/60">
                  Access Gate (Optional)
                </div>
                <select
                  value={(widget.settings._gateType as string) || "none"}
                  onChange={(e) =>
                    onChangeSettings({
                      ...widget.settings,
                      _gateType: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-black/20 bg-[#FAF8F5] px-2.5 py-1.5 text-xs font-bold text-black"
                >
                  <option value="none">Public (No Gate)</option>
                  <option value="age18">18+ Age Confirmation</option>
                  <option value="passcode">Passcode Lock</option>
                </select>

                {(widget.settings._gateType === "age18" ||
                  widget.settings._gateType === "passcode") && (
                  <input
                    type="text"
                    value={(widget.settings._gateLabel as string) || ""}
                    onChange={(e) =>
                      onChangeSettings({
                        ...widget.settings,
                        _gateLabel: e.target.value,
                      })
                    }
                    placeholder="Gate prompt title (e.g. VIP Release)"
                    className="w-full rounded-lg border border-black/20 bg-[#FAF8F5] px-2.5 py-1.5 text-xs text-black"
                  />
                )}

                {widget.settings._gateType === "passcode" && (
                  <input
                    type="password"
                    value={(widget.settings._gatePasscode as string) || ""}
                    onChange={(e) =>
                      onChangeSettings({
                        ...widget.settings,
                        _gatePasscode: e.target.value,
                      })
                    }
                    placeholder={
                      widget.settings._gatePasscodeHash
                        ? "Enter new passcode to change..."
                        : "Set access passcode"
                    }
                    className="w-full rounded-lg border border-black/20 bg-[#FAF8F5] px-2.5 py-1.5 text-xs text-black"
                  />
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
