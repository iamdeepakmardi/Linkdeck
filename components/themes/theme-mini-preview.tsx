import React from "react";
import { type ThemeDefinition } from "@/modules/themes/tokens";
import { Check, ChevronRight } from "lucide-react";

interface ThemeMiniPreviewProps {
  theme: ThemeDefinition;
  className?: string;
  isSelected?: boolean;
}

export function ThemeMiniPreview({
  theme,
  className = "w-[200px] h-[260px]",
  isSelected = false,
}: ThemeMiniPreviewProps) {
  const t = theme.tokens;

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-[12px] border p-3.5 transition-fast text-left select-none shadow-none ${
        isSelected
          ? "border-foreground"
          : "border-border hover:border-foreground/40"
      } ${className}`}
      style={{
        backgroundColor: t.bg,
        borderColor: isSelected ? t.accent : t.border,
        color: t.text,
      }}
    >
      {/* Small corner check when selected */}
      {isSelected && (
        <div
          className="absolute top-2 right-2 h-4 w-4 rounded-full flex items-center justify-center text-background z-10"
          style={{ backgroundColor: t.accent }}
        >
          <Check className="h-2.5 w-2.5 stroke-[2.5]" />
        </div>
      )}
      {/* Mini Profile Mock */}
      <div className="flex flex-col items-center text-center pt-1">
        <div
          className="h-8 w-8 rounded-full border mb-1.5 flex items-center justify-center text-[11px] font-semibold"
          style={{
            borderColor: t.border,
            backgroundColor: t.bgSubtle,
            color: t.text,
          }}
        >
          AR
        </div>
        <div
          className="text-xs font-medium tracking-tight truncate max-w-[150px]"
          style={{ fontFamily: t.fontDisplay }}
        >
          Alex Rivera
        </div>
        <div
          className="text-[9px] truncate max-w-[140px] mt-0.5 opacity-60"
          style={{ color: t.textMuted, fontFamily: t.fontSans }}
        >
          {theme.name}
        </div>
      </div>

      {/* Mini Link Button Mock */}
      <div
        className="w-full flex items-center justify-between px-2.5 py-1.5 border text-[10px] transition-fast"
        style={{
          borderRadius: t.radius,
          borderColor: t.border,
          backgroundColor: t.bgSubtle,
          color: t.text,
          fontFamily: t.fontSans,
        }}
      >
        <span className="truncate font-medium">Selected Work</span>
        <ChevronRight className="h-2.5 w-2.5 shrink-0 opacity-50" />
      </div>

      {/* Mini Media / Image Block Mock */}
      <div
        className="w-full h-16 overflow-hidden border flex items-center justify-center text-[9px] font-mono opacity-80"
        style={{
          borderRadius: t.radius,
          borderColor: t.border,
          backgroundColor: t.bgSubtle,
          color: t.textMuted,
        }}
      >
        <span className="opacity-40">preview block</span>
      </div>

      {/* Subtle Bottom Theme Label */}
      <div className="flex items-center justify-between pt-1 border-t border-border/20 text-[9px] font-mono text-theme-text-muted">
        <span className="capitalize">{theme.id}</span>
        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: t.accent }} />
      </div>
    </div>
  );
}
