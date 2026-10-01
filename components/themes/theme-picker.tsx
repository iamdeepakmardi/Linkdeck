"use client";

import React, { useState, useTransition } from "react";
import { SHIPPED_THEMES, type ThemeDefinition } from "@/modules/themes/tokens";
import { updatePageThemeAction } from "@/modules/themes/actions";
import { ThemeMiniPreview } from "./theme-mini-preview";
import { Loader2, Palette } from "lucide-react";

interface ThemePickerProps {
  pageId: string;
  currentTheme: string;
  onThemeSelect?: (themeId: string) => void;
}

export function ThemePicker({ pageId, currentTheme, onThemeSelect }: ThemePickerProps) {
  const [selectedTheme, setSelectedTheme] = useState(currentTheme || "clean");
  const [isPending, startTransition] = useTransition();
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleSelect = (theme: ThemeDefinition) => {
    setSelectedTheme(theme.id);
    onThemeSelect?.(theme.id);

    startTransition(async () => {
      setStatusMessage("Saving theme...");
      const res = await updatePageThemeAction(pageId, { themeId: theme.id as any });
      if (res.success) {
        setStatusMessage("Theme applied to page");
        setTimeout(() => setStatusMessage(null), 2000);
      } else {
        setStatusMessage("Failed to save theme");
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <Palette className="h-4 w-4 text-theme-text-muted" />
          <h3 className="text-xs font-mono uppercase tracking-wider text-theme-text-muted">
            Themes & Design System
          </h3>
        </div>

        {isPending && (
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-theme-text-muted">
            <Loader2 className="h-3 w-3 animate-spin" />
            Applying…
          </span>
        )}

        {statusMessage && !isPending && (
          <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
            {statusMessage}
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 justify-items-center">
        {Object.values(SHIPPED_THEMES).map((theme) => {
          const isSelected = selectedTheme === theme.id;

          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => handleSelect(theme)}
              className="text-left focus:outline-none transition-transform duration-140 ease-out hover:scale-[1.02]"
            >
              <ThemeMiniPreview
                theme={theme}
                isSelected={isSelected}
                className="w-[160px] h-[200px]"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
