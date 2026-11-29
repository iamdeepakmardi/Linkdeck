"use client";

import React, { useState, useTransition, useMemo } from "react";
import { SHIPPED_THEMES, type ThemeDefinition } from "@/modules/themes/tokens";
import { updatePageThemeAction } from "@/modules/themes/actions";
import type { ThemeCustomizationInput } from "@/modules/themes/schema";
import { ThemeMiniPreview } from "./theme-mini-preview";
import { Check, Loader2, Palette, RotateCcw, Search, SlidersHorizontal } from "lucide-react";

interface ThemePickerProps {
  pageId: string;
  currentTheme: string;
  initialCustomization?: Partial<ThemeCustomizationInput>;
  onThemeSelect?: (themeId: string, customization?: Partial<ThemeCustomizationInput>) => void;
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

export function ThemePicker({
  pageId,
  currentTheme,
  initialCustomization,
  onThemeSelect,
}: ThemePickerProps) {
  const [selectedTheme, setSelectedTheme] = useState(currentTheme || "clean");
  const [activeTab, setActiveTab] = useState<"presets" | "customize">("presets");
  const [customConfig, setCustomConfig] = useState<Omit<ThemeCustomizationInput, "themeId">>({
    customBg: initialCustomization?.customBg || "",
    customText: initialCustomization?.customText || "",
    customAccent: initialCustomization?.customAccent || "",
    customRadius: initialCustomization?.customRadius,
    customSpacing: initialCustomization?.customSpacing,
    fontPairing: initialCustomization?.fontPairing || "theme",
    buttonStyle: initialCustomization?.buttonStyle || "theme",
    colorMode: initialCustomization?.colorMode || "theme",
  });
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

  const persistTheme = (
    themeId: string,
    overrides: Omit<ThemeCustomizationInput, "themeId">,
    label: string
  ) => {
    onThemeSelect?.(themeId, overrides);

    startTransition(async () => {
      setStatusMessage(`Saving ${label}...`);
      const res = await updatePageThemeAction(pageId, {
        themeId: themeId as ThemeCustomizationInput["themeId"],
        ...overrides,
      });
      if (res.success) {
        setStatusMessage(`${label} saved`);
        setTimeout(() => setStatusMessage(null), 2500);
      } else {
        setStatusMessage(res.error || "Failed to save theme");
      }
    });
  };

  const handleSelect = (theme: ThemeDefinition) => {
    setSelectedTheme(theme.id);
    persistTheme(theme.id, customConfig, theme.name);
  };

  const handleCustomChange = (patch: Partial<Omit<ThemeCustomizationInput, "themeId">>) => {
    const next = { ...customConfig, ...patch };
    setCustomConfig(next);
    persistTheme(selectedTheme, next, "Custom tokens");
  };

  const handleResetOverrides = () => {
    const empty: Omit<ThemeCustomizationInput, "themeId"> = {
      customBg: "",
      customText: "",
      customAccent: "",
      customRadius: undefined,
      customSpacing: undefined,
      fontPairing: "theme",
      buttonStyle: "theme",
      colorMode: "theme",
    };
    setCustomConfig(empty);
    persistTheme(selectedTheme, empty, "Theme defaults");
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

        {/* Right Status Indicator + Mode Tabs */}
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg border-2 border-black bg-[#FAF8F5] p-0.5">
            <button
              type="button"
              onClick={() => setActiveTab("presets")}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-black uppercase cursor-pointer transition ${
                activeTab === "presets" ? "bg-[#FFE600] text-black" : "text-black/60 hover:text-black"
              }`}
            >
              <Palette className="h-3 w-3" />
              <span>Presets</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("customize")}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-black uppercase cursor-pointer transition ${
                activeTab === "customize" ? "bg-[#FFE600] text-black" : "text-black/60 hover:text-black"
              }`}
            >
              <SlidersHorizontal className="h-3 w-3" />
              <span>Customize</span>
            </button>
          </div>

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

      {activeTab === "customize" ? (
        <div className="p-4 space-y-5 bg-[#FAF8F5] rounded-2xl border-2 border-black">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-black">
                Token Overrides ({SHIPPED_THEMES[selectedTheme]?.name || selectedTheme})
              </h4>
              <p className="text-[11px] text-black/60">
                Fine-tune palette, typography, button shape, spacing, and dark mode on top of your active theme.
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetOverrides}
              className="inline-flex items-center gap-1 rounded-lg border-2 border-black bg-white px-2.5 py-1 text-[11px] font-bold text-black hover:bg-[#FFE600] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="block space-y-1">
              <span className="text-[11px] font-mono font-bold uppercase text-black/70">Background Hex</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={customConfig.customBg || SHIPPED_THEMES[selectedTheme]?.tokens.bg || "#ffffff"}
                  onChange={(e) => handleCustomChange({ customBg: e.target.value })}
                  className="h-9 w-10 rounded border-2 border-black cursor-pointer bg-white"
                />
                <input
                  type="text"
                  value={customConfig.customBg || ""}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === "" || /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(val)) {
                      handleCustomChange({ customBg: val });
                    } else {
                      setCustomConfig((prev) => ({ ...prev, customBg: val }));
                    }
                  }}
                  placeholder="Theme default"
                  className="flex-1 rounded-lg border-2 border-black bg-white px-2.5 py-1.5 text-xs font-mono text-black"
                />
              </div>
            </label>

            <label className="block space-y-1">
              <span className="text-[11px] font-mono font-bold uppercase text-black/70">Text Hex</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={customConfig.customText || SHIPPED_THEMES[selectedTheme]?.tokens.text || "#111113"}
                  onChange={(e) => handleCustomChange({ customText: e.target.value })}
                  className="h-9 w-10 rounded border-2 border-black cursor-pointer bg-white"
                />
                <input
                  type="text"
                  value={customConfig.customText || ""}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === "" || /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(val)) {
                      handleCustomChange({ customText: val });
                    } else {
                      setCustomConfig((prev) => ({ ...prev, customText: val }));
                    }
                  }}
                  placeholder="Theme default"
                  className="flex-1 rounded-lg border-2 border-black bg-white px-2.5 py-1.5 text-xs font-mono text-black"
                />
              </div>
            </label>

            <label className="block space-y-1">
              <span className="text-[11px] font-mono font-bold uppercase text-black/70">Accent Hex</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={customConfig.customAccent || SHIPPED_THEMES[selectedTheme]?.tokens.accent || "#111113"}
                  onChange={(e) => handleCustomChange({ customAccent: e.target.value })}
                  className="h-9 w-10 rounded border-2 border-black cursor-pointer bg-white"
                />
                <input
                  type="text"
                  value={customConfig.customAccent || ""}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === "" || /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(val)) {
                      handleCustomChange({ customAccent: val });
                    } else {
                      setCustomConfig((prev) => ({ ...prev, customAccent: val }));
                    }
                  }}
                  placeholder="Theme default"
                  className="flex-1 rounded-lg border-2 border-black bg-white px-2.5 py-1.5 text-xs font-mono text-black"
                />
              </div>
            </label>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <label className="block space-y-1">
              <span className="text-[11px] font-mono font-bold uppercase text-black/70">Color Mode</span>
              <select
                value={customConfig.colorMode || "theme"}
                onChange={(e) =>
                  handleCustomChange({ colorMode: e.target.value as ThemeCustomizationInput["colorMode"] })
                }
                className="w-full rounded-lg border-2 border-black bg-white px-2.5 py-1.5 text-xs font-bold text-black"
              >
                <option value="theme">Theme Default</option>
                <option value="light">Light</option>
                <option value="dark">Dark Mode</option>
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-[11px] font-mono font-bold uppercase text-black/70">Font Pairing</span>
              <select
                value={customConfig.fontPairing || "theme"}
                onChange={(e) =>
                  handleCustomChange({ fontPairing: e.target.value as ThemeCustomizationInput["fontPairing"] })
                }
                className="w-full rounded-lg border-2 border-black bg-white px-2.5 py-1.5 text-xs font-bold text-black"
              >
                <option value="theme">Theme Default</option>
                <option value="sans">Inter Sans</option>
                <option value="serif">Editorial Serif</option>
                <option value="mono">JetBrains Mono</option>
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-[11px] font-mono font-bold uppercase text-black/70">Button Style</span>
              <select
                value={customConfig.buttonStyle || "theme"}
                onChange={(e) =>
                  handleCustomChange({ buttonStyle: e.target.value as ThemeCustomizationInput["buttonStyle"] })
                }
                className="w-full rounded-lg border-2 border-black bg-white px-2.5 py-1.5 text-xs font-bold text-black"
              >
                <option value="theme">Theme Default</option>
                <option value="outline">Crisp Outline</option>
                <option value="solid">Solid Fill</option>
                <option value="soft">Soft Tinted</option>
                <option value="pill">Rounded Pill</option>
                <option value="brutal">Neo-Brutal</option>
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-[11px] font-mono font-bold uppercase text-black/70">Corner Radius</span>
              <select
                value={customConfig.customRadius || ""}
                onChange={(e) =>
                  handleCustomChange({
                    customRadius: (e.target.value || undefined) as ThemeCustomizationInput["customRadius"],
                  })
                }
                className="w-full rounded-lg border-2 border-black bg-white px-2.5 py-1.5 text-xs font-bold text-black"
              >
                <option value="">Theme Default</option>
                <option value="0px">0px (Sharp)</option>
                <option value="4px">4px</option>
                <option value="8px">8px</option>
                <option value="12px">12px</option>
                <option value="16px">16px</option>
                <option value="20px">20px</option>
                <option value="28px">28px (Pill)</option>
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-[11px] font-mono font-bold uppercase text-black/70">Widget Gap</span>
              <select
                value={customConfig.customSpacing || ""}
                onChange={(e) =>
                  handleCustomChange({
                    customSpacing: (e.target.value || undefined) as ThemeCustomizationInput["customSpacing"],
                  })
                }
                className="w-full rounded-lg border-2 border-black bg-white px-2.5 py-1.5 text-xs font-bold text-black"
              >
                <option value="">Theme Default</option>
                <option value="12px">Compact (12px)</option>
                <option value="16px">Balanced (16px)</option>
                <option value="20px">Relaxed (20px)</option>
                <option value="24px">Airy (24px)</option>
              </select>
            </label>
          </div>
        </div>
      ) : (
        <>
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
        </>
      )}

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
