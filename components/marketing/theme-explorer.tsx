"use client";

import React, { useState } from "react";
import { SHIPPED_THEMES, type ThemeDefinition, getThemeCssVariables } from "@/modules/themes/tokens";
import { ThemeMiniPreview } from "@/components/themes/theme-mini-preview";
import { ChevronRight, Code2, Sparkles } from "lucide-react";

export function ThemeExplorer() {
  const [activeThemeId, setActiveThemeId] = useState<string>("clean");
  const activeTheme = SHIPPED_THEMES[activeThemeId] || SHIPPED_THEMES.clean;
  const t = activeTheme.tokens;

  return (
    <div className="w-full space-y-12">
      {/* Interactive Theme Switcher Bar */}
      <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
        {Object.values(SHIPPED_THEMES).map((theme) => {
          const isActive = theme.id === activeThemeId;
          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => setActiveThemeId(theme.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium transition-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground ${
                isActive
                  ? "bg-foreground text-background"
                  : "border border-border bg-background text-theme-text-muted hover:text-foreground hover:border-foreground/30"
              }`}
            >
              <span
                className="h-2 w-2 rounded-full shrink-0"
                style={{ backgroundColor: theme.tokens.accent }}
              />
              <span>{theme.name.replace(" (Default)", "")}</span>
            </button>
          );
        })}
      </div>

      {/* Live Interactive Canvas demonstrating Active Theme */}
      <div className="max-w-xl mx-auto rounded-2xl border border-border p-6 md:p-8 transition-fast"
        style={getThemeCssVariables(activeTheme.id)}
      >
        <div
          className="rounded-xl border p-6 transition-fast text-left space-y-5"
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
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: t.accent }}
              />
              <span className="text-xs font-mono font-semibold uppercase tracking-wider">
                {activeTheme.name}
              </span>
            </div>
            <span className="text-[11px] font-mono opacity-60">
              radius: {t.radius}
            </span>
          </div>

          {/* Profile Simulation */}
          <div className="flex items-center gap-3.5">
            <div
              className="h-11 w-11 rounded-full border flex items-center justify-center text-sm font-semibold shrink-0"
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
                className="text-lg font-normal leading-tight"
                style={{ fontFamily: t.fontDisplay }}
              >
                Elena Rostova
              </h4>
              <p className="text-xs opacity-70 mt-0.5" style={{ color: t.textMuted }}>
                Senior Infrastructure Architect
              </p>
            </div>
          </div>

          {/* Sample Link Button styled to this theme */}
          <div
            className="w-full py-3 px-4 border transition-fast flex items-center justify-between cursor-pointer"
            style={{
              borderColor: t.border,
              backgroundColor: t.bgSubtle,
              borderRadius: t.radius,
              color: t.text,
            }}
          >
            <div className="text-xs font-medium">
              Read Distributed Systems Handbook
            </div>
            <ChevronRight className="h-3.5 w-3.5 opacity-60" />
          </div>

          {/* Description and Token Details */}
          <div
            className="text-xs leading-relaxed pt-2 border-t"
            style={{ borderColor: t.border, color: t.textMuted }}
          >
            {activeTheme.description}
          </div>
        </div>
      </div>

      {/* Grid of all 8 Shipped Themes */}
      <div className="pt-6">
        <h3 className="text-sm font-mono uppercase tracking-wider text-theme-text-muted mb-8 text-center">
          All 8 Curated Design Systems
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center">
          {Object.values(SHIPPED_THEMES).map((theme) => (
            <div
              key={theme.id}
              onClick={() => setActiveThemeId(theme.id)}
              className="cursor-pointer"
            >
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
