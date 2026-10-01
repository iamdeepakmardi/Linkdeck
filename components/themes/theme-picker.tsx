"use client";

import React, { useState, useTransition, useMemo } from "react";
import { SHIPPED_THEMES, type ThemeDefinition } from "@/modules/themes/tokens";
import { updatePageThemeAction } from "@/modules/themes/actions";
import { ThemeMiniPreview } from "./theme-mini-preview";
import { Check, Loader2, Palette, Search, Sparkles } from "lucide-react";

interface ThemePickerProps {
  pageId: string;
  currentTheme: string;
  onThemeSelect?: (themeId: string) => void;
}

type ThemeCategory = "all" | "refined" | "tactile" | "brutalist" | "retro" | "atmospheric";

const THEME_CATEGORIES: { id: ThemeCategory; label: string; themeIds: string[] }[] = [
  {
    id: "all",
    label: "All Themes (15)",
    themeIds: [],
  },
  {
    id: "refined",
    label: "Refined & Editorial",
    themeIds: ["clean", "editorial", "warm"],
  },
  {
    id: "tactile",
    label: "Tactile & 3D",
    themeIds: ["neumorphism", "claymorphism", "paper"],
  },
  {
    id: "brutalist",
    label: "Physical & Brutalist",
    themeIds: ["bold", "minimal", "swiss"],
  },
  {
    id: "retro",
    label: "Retro & Cyber",
    themeIds: ["terminal", "cyberpunk", "mono"],
  },
  {
    id: "atmospheric",
    label: "Atmospheric & Motion",
    themeIds: ["glassmorphism", "kinetic", "soft"],
  },
];

export function ThemePicker({ pageId, currentTheme, onThemeSelect }: ThemePickerProps) {
  const [selectedTheme, setSelectedTheme] = useState(currentTheme || "clean");
  const [activeCategory, setActiveCategory] = useState<ThemeCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isPending, startTransition] = useTransition();
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const allThemes = useMemo(() => Object.values(SHIPPED_THEMES), []);

  const filteredThemes = useMemo(() => {
    return allThemes.filter((theme) => {
      // Category filter
      if (activeCategory !== "all") {
        const cat = THEME_CATEGORIES.find((c) => c.id === activeCategory);
        if (cat && !cat.themeIds.includes(theme.id)) {
          return false;
        }
      }

      // Search filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = theme.name.toLowerCase().includes(query);
        const matchesId = theme.id.toLowerCase().includes(query);
        const matchesDesc = (theme.description || "").toLowerCase().includes(query);
        return matchesName || matchesId || matchesDesc;
      }

      return true;
    });
  }, [allThemes, activeCategory, searchQuery]);

  const handleSelect = (theme: ThemeDefinition) => {
    setSelectedTheme(theme.id);
    onThemeSelect?.(theme.id);

    startTransition(async () => {
      setStatusMessage(`Applying ${theme.name}...`);
      const res = await updatePageThemeAction(pageId, { themeId: theme.id as any });
      if (res.success) {
        setStatusMessage(`Theme "${theme.name}" applied successfully`);
        setTimeout(() => setStatusMessage(null), 2500);
      } else {
        setStatusMessage(res.error || "Failed to save theme");
      }
    });
  };

  return (
    <div className="space-y-5">
      {/* Header with Search and Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-foreground/5 border border-border flex items-center justify-center text-foreground">
            <Palette className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground">
              Themes &amp; Design Systems
            </h3>
            <p className="text-[11px] text-theme-text-muted">
              Choose from 15 crafted visual identities that adapt every widget.
            </p>
          </div>
        </div>

        {/* Right Status Indicator */}
        <div className="flex items-center gap-2">
          {isPending && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono bg-foreground/10 text-foreground animate-pulse">
              <Loader2 className="h-3 w-3 animate-spin" />
              Saving to Edge…
            </span>
          )}

          {statusMessage && !isPending && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
              <Check className="h-3 w-3" />
              {statusMessage}
            </span>
          )}
        </div>
      </div>

      {/* Filter Tabs and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {THEME_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition-all duration-140 cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-foreground text-background font-semibold shadow-xs"
                  : "bg-muted/40 hover:bg-muted text-theme-text-muted hover:text-foreground"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[200px]">
          <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-theme-text-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search 15 themes..."
            className="w-full rounded-full border border-border bg-background pl-8 pr-3 py-1.5 text-xs text-foreground placeholder:text-theme-text-muted/60 focus:border-foreground focus:outline-none transition-all"
          />
        </div>
      </div>

      {/* Theme Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 justify-items-center max-h-[55vh] overflow-y-auto pr-1">
        {filteredThemes.length === 0 ? (
          <div className="col-span-full py-12 text-center text-xs font-mono text-theme-text-muted">
            No themes match &ldquo;{searchQuery}&rdquo; in this category.
          </div>
        ) : (
          filteredThemes.map((theme) => {
            const isSelected = selectedTheme === theme.id;

            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => handleSelect(theme)}
                className="w-full text-left focus:outline-none transition-all duration-140 cursor-pointer rounded-xl group"
              >
                <ThemeMiniPreview
                  theme={theme}
                  isSelected={isSelected}
                  className="w-full h-[225px]"
                />
              </button>
            );
          })
        )}
      </div>

      {/* Bottom active theme callout */}
      <div className="pt-2 border-t border-border flex items-center justify-between text-[11px] font-mono text-theme-text-muted">
        <div className="flex items-center gap-2">
          <span>Active:</span>
          <span className="font-bold text-foreground capitalize">
            {SHIPPED_THEMES[selectedTheme]?.name || selectedTheme}
          </span>
          <span className="text-[10px] opacity-75">
            ({SHIPPED_THEMES[selectedTheme]?.description})
          </span>
        </div>
        <span className="text-[10px]">Instant edge auto-sync</span>
      </div>
    </div>
  );
}
