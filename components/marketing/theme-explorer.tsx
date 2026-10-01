"use client";

import React, { useState } from "react";
import { SHIPPED_THEMES, type ThemeDefinition, getThemeCssVariables } from "@/modules/themes/tokens";
import { ThemeMiniPreview } from "@/components/themes/theme-mini-preview";
import { ChevronRight, Code2, Sparkles } from "lucide-react";

export function ThemeExplorer() {
  const [activeThemeId, setActiveThemeId] = useState<string>("bold");
  const activeTheme = SHIPPED_THEMES[activeThemeId] || SHIPPED_THEMES.bold;

  // Use darkTokens if available for dark mode cohesion
  const t = {
    ...activeTheme.tokens,
    ...(activeTheme.id === "clean" ? activeTheme.darkTokens : {}),
  };

  return (
    <div className="w-full space-y-8 text-black">
      {/* Interactive Theme Switcher Bar */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-4xl mx-auto">
        {Object.values(SHIPPED_THEMES).map((theme) => {
          const isActive = theme.id === activeThemeId;
          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => setActiveThemeId(theme.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border-2 border-black text-xs font-black uppercase tracking-wider transition-all duration-140 cursor-pointer ${
                isActive
                  ? "bg-[#FFE600] text-black shadow-none translate-x-[1px] translate-y-[1px]"
                  : "bg-white text-black shadow-[2.5px_2.5px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3.5px_3.5px_0px_0px_#000000]"
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full border border-black shrink-0"
                style={{ backgroundColor: theme.tokens.accent }}
              />
              <span>{theme.name.replace(" (Default)", "")}</span>
            </button>
          );
        })}
      </div>

      {/* Live Interactive Canvas with Retro Mac / Browser Chrome */}
      <div className="max-w-xl mx-auto rounded-3xl border-3 sm:border-4 border-black bg-white shadow-[8px_8px_0px_0px_#000000] overflow-hidden">
        {/* Retro Chrome Window Header */}
        <div className="flex items-center justify-between border-b-3 border-black bg-[#FAF8F5] px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full border-2 border-black bg-[#FF5F56]" />
            <span className="h-3 w-3 rounded-full border-2 border-black bg-[#FFBD2E]" />
            <span className="h-3 w-3 rounded-full border-2 border-black bg-[#27C93F]" />
          </div>
          <span className="text-xs font-mono font-black uppercase text-black">
            THEME_PREVIEW: {activeTheme.name.toUpperCase()}
          </span>
          <span className="rounded border border-black bg-white px-1.5 text-[10px] font-mono font-black">
            LIVE
          </span>
        </div>

        {/* Live Canvas Area */}
        <div className="p-6 sm:p-7" style={getThemeCssVariables(activeTheme.id)}>
          <div
            className="rounded-2xl border-2 p-5 transition-all duration-140 text-left space-y-4"
            style={{
              backgroundColor: t.bg,
              color: t.text,
              borderColor: t.border,
              borderRadius: t.radius,
              fontFamily: t.fontSans,
            }}
          >
            {/* Header row with Theme ID Pill and Font info */}
            <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: t.border }}>
              <div className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded-full border border-black"
                  style={{ backgroundColor: t.accent }}
                />
                <span className="text-xs font-mono font-black uppercase tracking-wider">
                  {activeTheme.name}
                </span>
              </div>
              <span className="text-[11px] font-mono font-bold opacity-75">
                radius: {t.radius}
              </span>
            </div>

            {/* Profile Simulation */}
            <div className="flex items-center gap-3">
              <div
                className="h-12 w-12 rounded-xl border-2 flex items-center justify-center text-sm font-black shrink-0"
                style={{
                  borderColor: t.border,
                  backgroundColor: t.bgSubtle,
                  color: t.text,
                }}
              >
                LD
              </div>
              <div>
                <h4
                  className="text-base font-bold leading-tight"
                  style={{ fontFamily: t.fontDisplay }}
                >
                  Elena Rostova
                </h4>
                <p className="text-xs opacity-75 mt-0.5" style={{ color: t.textMuted }}>
                  Senior Infrastructure Architect
                </p>
              </div>
            </div>

            {/* Sample Link Button styled to this theme */}
            <div
              className="w-full py-3 px-4 border-2 transition-all duration-140 flex items-center justify-between cursor-pointer hover:opacity-90"
              style={{
                borderColor: t.border,
                backgroundColor: t.bgSubtle,
                borderRadius: t.radius,
                color: t.text,
              }}
            >
              <div className="text-xs font-bold uppercase tracking-tight">
                Read Distributed Systems Handbook
              </div>
              <ChevronRight className="h-4 w-4 opacity-75" />
            </div>

            {/* Description and Token Details */}
            <div
              className="text-xs leading-relaxed pt-3 border-t font-medium"
              style={{ borderColor: t.border, color: t.textMuted }}
            >
              {activeTheme.description}
            </div>
          </div>
        </div>
      </div>

      {/* Grid of all 8 Shipped Themes in Neo-Brutal Cards */}
      <div className="pt-6">
        <h3 className="text-xs font-mono font-black uppercase tracking-wider text-black/60 mb-6 text-center">
          ✦ ALL 8 CURATED DESIGN SYSTEMS · CLICK TO AUDIT ✦
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 justify-items-center">
          {Object.values(SHIPPED_THEMES).map((theme) => (
            <div
              key={theme.id}
              onClick={() => setActiveThemeId(theme.id)}
              className={`w-full rounded-2xl border-2 border-black p-3 bg-white transition-all duration-140 cursor-pointer ${
                theme.id === activeThemeId
                  ? "bg-[#FFE600] shadow-[5px_5px_0px_0px_#000000] -translate-x-[2px] -translate-y-[2px]"
                  : "shadow-[3px_3px_0px_0px_#000000] hover:shadow-[5px_5px_0px_0px_#000000] hover:-translate-x-[1px] hover:-translate-y-[1px]"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black uppercase text-black truncate">
                  {theme.name.replace(" (Default)", "")}
                </span>
                <span
                  className="h-2.5 w-2.5 rounded-full border border-black shrink-0"
                  style={{ backgroundColor: theme.tokens.accent }}
                />
              </div>
              <ThemeMiniPreview
                theme={theme}
                isSelected={theme.id === activeThemeId}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
