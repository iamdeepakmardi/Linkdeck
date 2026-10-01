"use client";

import React, { useState, useTransition } from "react";
import { SHIPPED_THEMES, type ThemeDefinition } from "@/modules/themes/tokens";
import { updatePageThemeAction } from "@/modules/themes/actions";
import { Check, Loader2, Palette } from "lucide-react";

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
          <h3 className="text-xs font-semibold uppercase tracking-wider text-theme-text-muted">
            Themes & Design System
          </h3>
        </div>

        {isPending && (
          <span className="inline-flex items-center gap-1 text-[11px] text-theme-text-muted font-medium">
            <Loader2 className="h-3 w-3 animate-spin" />
            Applying…
          </span>
        )}

        {statusMessage && !isPending && (
          <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
            {statusMessage}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.values(SHIPPED_THEMES).map((theme) => {
          const isSelected = selectedTheme === theme.id;
          const t = theme.tokens;

          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => handleSelect(theme)}
              className={`text-left rounded-xl border p-4 transition-all duration-150 flex flex-col justify-between ${
                isSelected
                  ? "border-foreground ring-2 ring-foreground shadow-md"
                  : "border-border hover:border-foreground/50"
              }`}
              style={{
                backgroundColor: t.bg,
                color: t.text,
              }}
            >
              <div className="space-y-3 w-full">
                {/* Visual Swatch */}
                <div
                  className="rounded-lg p-3 border space-y-2"
                  style={{
                    backgroundColor: t.bgSubtle,
                    borderColor: t.border,
                  }}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="h-5 w-5 rounded-full"
                      style={{ backgroundColor: t.accent }}
                    />
                    <div
                      className="h-2 w-16 rounded"
                      style={{ backgroundColor: t.text, opacity: 0.8 }}
                    />
                  </div>
                  <div
                    className="h-1.5 w-full rounded"
                    style={{ backgroundColor: t.textMuted, opacity: 0.4 }}
                  />
                  <div
                    className="rounded border p-1 text-[10px] text-center font-medium"
                    style={{
                      borderColor: t.border,
                      borderRadius: t.radius,
                      backgroundColor: t.bg,
                    }}
                  >
                    Button Preview
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-xs">{theme.name}</h4>
                    {isSelected && (
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-foreground text-background">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                    )}
                  </div>
                  <p
                    className="text-[11px] mt-1 leading-snug line-clamp-2"
                    style={{ color: t.textMuted }}
                  >
                    {theme.description}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
