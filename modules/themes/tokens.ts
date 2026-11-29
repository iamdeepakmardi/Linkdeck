export interface ThemeDefinition {
  id: string;
  name: string;
  description: string;
  tokens: {
    bg: string;
    bgSubtle: string;
    text: string;
    textMuted: string;
    accent: string;
    border: string;
    radius: string;
    spaceWidget: string;
    maxWidth: string;
    fontSans: string;
    fontDisplay: string;
    fontMono?: string;
    noiseOpacity?: number;
  };
  darkTokens?: Partial<ThemeDefinition["tokens"]>;
}

export const CORE_TOKENS = {
  fontDisplay: "var(--font-display, 'Instrument Serif', Georgia, serif)",
  fontSans: "var(--font-sans, 'Inter', -apple-system, sans-serif)",
  fontMono: "var(--font-mono, 'JetBrains Mono', monospace)",
  typography: {
    display: { size: "88px", lineHeight: "1.02", letterSpacing: "-0.03em" },
    h1: { size: "40px", lineHeight: "1.1", letterSpacing: "-0.02em" },
    h2: { size: "22px", lineHeight: "1.25", letterSpacing: "-0.01em" },
    body: { size: "16px", lineHeight: "1.6", letterSpacing: "normal" },
    small: { size: "14px", lineHeight: "1.5", letterSpacing: "normal" },
    micro: { size: "12px", lineHeight: "1.4", letterSpacing: "+0.08em" },
  },
  spacing: {
    1: "4px",
    2: "8px",
    3: "12px",
    4: "16px",
    6: "24px",
    10: "40px",
    16: "64px",
    24: "96px",
  },
  noiseOpacity: {
    default: 0.025,
    zero: 0,
  },
} as const;

export const SHIPPED_THEMES: Record<string, ThemeDefinition> = {
  // 1. Clean (Default, §9.1)
  clean: {
    id: "clean",
    name: "Clean (Default)",
    description: "Quiet, editorial, high-contrast, generous whitespace. No shadows or gradients.",
    tokens: {
      bg: "#ffffff",
      bgSubtle: "#f7f7f8",
      text: "#111113",
      textMuted: "#5b5b66",
      accent: "#111113",
      border: "#e7e7ea",
      radius: "12px",
      spaceWidget: "20px",
      maxWidth: "640px",
      fontSans: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      fontDisplay: 'var(--font-display, "Instrument Serif", Georgia, serif)',
      fontMono: 'var(--font-mono, "JetBrains Mono", monospace)',
      noiseOpacity: 0.025,
    },
    darkTokens: {
      bg: "#0b0b0c",
      bgSubtle: "#141416",
      text: "#f5f5f7",
      textMuted: "#a1a1aa",
      accent: "#f5f5f7",
      border: "#26262b",
    },
  },

  // 2. Minimal
  minimal: {
    id: "minimal",
    name: "Minimal",
    description: "Ultra-sparse, stark black-and-white, zero distraction.",
    tokens: {
      bg: "#ffffff",
      bgSubtle: "#fafafa",
      text: "#000000",
      textMuted: "#666666",
      accent: "#000000",
      border: "#eeeeee",
      radius: "0px",
      spaceWidget: "16px",
      maxWidth: "600px",
      fontSans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      fontDisplay: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      fontMono: 'var(--font-mono, "JetBrains Mono", monospace)',
      noiseOpacity: 0,
    },
  },

  // 3. Editorial
  editorial: {
    id: "editorial",
    name: "Editorial",
    description: "Serif typography, literary cadence, warm off-white tones.",
    tokens: {
      bg: "#fbfaf8",
      bgSubtle: "#f3f0ea",
      text: "#22201d",
      textMuted: "#6a6660",
      accent: "#8b261e",
      border: "#e3dec3",
      radius: "6px",
      spaceWidget: "24px",
      maxWidth: "640px",
      fontSans: 'Georgia, Cambria, "Times New Roman", Times, serif',
      fontDisplay: 'var(--font-display, "Instrument Serif", Georgia, serif)',
      fontMono: 'var(--font-mono, "JetBrains Mono", monospace)',
      noiseOpacity: 0.025,
    },
  },

  // 4. Soft
  soft: {
    id: "soft",
    name: "Soft",
    description: "Warm pillowy radii, gentle zinc grays, tactile and approachable.",
    tokens: {
      bg: "#f8f9fa",
      bgSubtle: "#f0f2f5",
      text: "#1f2937",
      textMuted: "#6b7280",
      accent: "#4f46e5",
      border: "#e5e7eb",
      radius: "20px",
      spaceWidget: "16px",
      maxWidth: "620px",
      fontSans: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontDisplay: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontMono: 'var(--font-mono, "JetBrains Mono", monospace)',
      noiseOpacity: 0.025,
    },
  },

  // 5. Bold
  bold: {
    id: "bold",
    name: "Bold",
    description: "High-contrast geometric brutalism, solid 2px borders, punchy accents.",
    tokens: {
      bg: "#ffffff",
      bgSubtle: "#f3f4f6",
      text: "#000000",
      textMuted: "#4b5563",
      accent: "#000000",
      border: "#000000",
      radius: "4px",
      spaceWidget: "18px",
      maxWidth: "640px",
      fontSans: 'Impact, -apple-system, BlinkMacSystemFont, sans-serif',
      fontDisplay: 'Impact, -apple-system, BlinkMacSystemFont, sans-serif',
      fontMono: 'var(--font-mono, "JetBrains Mono", monospace)',
      noiseOpacity: 0.025,
    },
  },

  // 6. Terminal
  terminal: {
    id: "terminal",
    name: "Terminal",
    description: "CRT phosphors, monospace code aesthetics, developer native.",
    tokens: {
      bg: "#0d1117",
      bgSubtle: "#161b22",
      text: "#58a6ff",
      textMuted: "#8b949e",
      accent: "#3fb950",
      border: "#30363d",
      radius: "6px",
      spaceWidget: "16px",
      maxWidth: "680px",
      fontSans: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
      fontDisplay: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
      fontMono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
      noiseOpacity: 0,
    },
  },

  // 7. Warm
  warm: {
    id: "warm",
    name: "Warm Earth",
    description: "Terracotta accents, warm sand backgrounds, organic craftsmanship.",
    tokens: {
      bg: "#fdfbf7",
      bgSubtle: "#f7f2ea",
      text: "#2c2420",
      textMuted: "#7a6e65",
      accent: "#c85a32",
      border: "#eae2d7",
      radius: "14px",
      spaceWidget: "20px",
      maxWidth: "640px",
      fontSans: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
      fontDisplay: 'var(--font-display, "Instrument Serif", Georgia, serif)',
      fontMono: 'var(--font-mono, "JetBrains Mono", monospace)',
      noiseOpacity: 0.025,
    },
  },

  // 8. Mono
  mono: {
    id: "mono",
    name: "Mono Space",
    description: "Strict technical grid, architectural structure, grayscale neutrality.",
    tokens: {
      bg: "#18181b",
      bgSubtle: "#27272a",
      text: "#fafafa",
      textMuted: "#a1a1aa",
      accent: "#fafafa",
      border: "#3f3f46",
      radius: "8px",
      spaceWidget: "16px",
      maxWidth: "640px",
      fontSans: 'Menlo, Monaco, Consolas, "Liberation Mono", monospace',
      fontDisplay: 'Menlo, Monaco, Consolas, "Liberation Mono", monospace',
      fontMono: 'Menlo, Monaco, Consolas, "Liberation Mono", monospace',
      noiseOpacity: 0,
    },
  },

  // 9. Glassmorphism
  glassmorphism: {
    id: "glassmorphism",
    name: "Glassmorphism",
    description: "Translucent frosted cards, 20px blur, vivid ambient gradient backdrop.",
    tokens: {
      bg: "rgba(15, 23, 42, 0.88)",
      bgSubtle: "rgba(255, 255, 255, 0.12)",
      text: "#ffffff",
      textMuted: "rgba(255, 255, 255, 0.7)",
      accent: "#7dd3fc",
      border: "rgba(255, 255, 255, 0.25)",
      radius: "16px",
      spaceWidget: "20px",
      maxWidth: "640px",
      fontSans: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      fontDisplay: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      fontMono: 'var(--font-mono, "JetBrains Mono", monospace)',
      noiseOpacity: 0.015,
    },
  },

  // 10. Neumorphism
  neumorphism: {
    id: "neumorphism",
    name: "Neumorphism",
    description: "Soft extruded tactile surfaces, inverted pressed states, WCAG accessible.",
    tokens: {
      bg: "#e2e8f0",
      bgSubtle: "#e2e8f0",
      text: "#111827",
      textMuted: "#4b5563",
      accent: "#2563eb",
      border: "transparent",
      radius: "16px",
      spaceWidget: "20px",
      maxWidth: "640px",
      fontSans: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      fontDisplay: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      fontMono: 'var(--font-mono, "JetBrains Mono", monospace)',
      noiseOpacity: 0.01,
    },
  },

  // 11. Claymorphism
  claymorphism: {
    id: "claymorphism",
    name: "Claymorphism",
    description: "Puffy 3D tactile clay, bulbous pill shapes, bright mint and coral candy pastels.",
    tokens: {
      bg: "#f0fdf4",
      bgSubtle: "#a6fae2",
      text: "#0f172a",
      textMuted: "#475569",
      accent: "#ff8e72",
      border: "rgba(0, 0, 0, 0.08)",
      radius: "28px",
      spaceWidget: "24px",
      maxWidth: "640px",
      fontSans: 'ui-rounded, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontDisplay: 'ui-rounded, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontMono: 'var(--font-mono, "JetBrains Mono", monospace)',
      noiseOpacity: 0.02,
    },
  },

  // 12. Swiss / International
  swiss: {
    id: "swiss",
    name: "Swiss Grid",
    description: "Strict 12-column grid, Helvetica hierarchy, zero radius, Swiss Red accent.",
    tokens: {
      bg: "#ffffff",
      bgSubtle: "#f8f8f8",
      text: "#000000",
      textMuted: "#666666",
      accent: "#e30613",
      border: "#000000",
      radius: "0px",
      spaceWidget: "16px",
      maxWidth: "640px",
      fontSans: 'Helvetica Neue, Arial, Inter, sans-serif',
      fontDisplay: 'Helvetica Neue, Arial, Inter, sans-serif',
      fontMono: 'var(--font-mono, "JetBrains Mono", monospace)',
      noiseOpacity: 0,
    },
  },

  // 13. Cyberpunk
  cyberpunk: {
    id: "cyberpunk",
    name: "Cyberpunk Neon",
    description: "Deep black, electric cyan and magenta laser glow, monospace HUD telemetry.",
    tokens: {
      bg: "#0a0a0f",
      bgSubtle: "#12121e",
      text: "#00f0ff",
      textMuted: "#8e8ea0",
      accent: "#ff007f",
      border: "#00f0ff",
      radius: "4px",
      spaceWidget: "18px",
      maxWidth: "640px",
      fontSans: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
      fontDisplay: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
      fontMono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
      noiseOpacity: 0,
    },
  },

  // 14. Paper / Stationery
  paper: {
    id: "paper",
    name: "Stationery Paper",
    description: "Notebook, post-it, index card with warm ruled lines and tactile stationery feel.",
    tokens: {
      bg: "#fefaf0",
      bgSubtle: "#fff785",
      text: "#1c1917",
      textMuted: "#78716c",
      accent: "#b45309",
      border: "#e7e5e4",
      radius: "4px",
      spaceWidget: "20px",
      maxWidth: "640px",
      fontSans: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
      fontDisplay: 'var(--font-display, "Instrument Serif", Georgia, serif)',
      fontMono: 'var(--font-mono, "JetBrains Mono", monospace)',
      noiseOpacity: 0.04,
    },
  },

  // 15. Kinetic
  kinetic: {
    id: "kinetic",
    name: "Kinetic Motion",
    description: "Living UI with perpetual subtle drift, breathing glow ring, active pulses.",
    tokens: {
      bg: "#121214",
      bgSubtle: "#1a1a1f",
      text: "#f4f4f6",
      textMuted: "#a1a1aa",
      accent: "#ffe600",
      border: "#3f3f46",
      radius: "16px",
      spaceWidget: "20px",
      maxWidth: "640px",
      fontSans: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
      fontDisplay: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
      fontMono: 'var(--font-mono, "JetBrains Mono", monospace)',
      noiseOpacity: 0.02,
    },
  },
};

export function getTheme(themeId?: string): ThemeDefinition {
  if (!themeId || !SHIPPED_THEMES[themeId]) {
    return SHIPPED_THEMES.clean;
  }
  return SHIPPED_THEMES[themeId];
}

export interface ThemeCssOverrides {
  bg?: string;
  text?: string;
  accent?: string;
  radius?: string;
  spaceWidget?: string;
  customBg?: string;
  customText?: string;
  customAccent?: string;
  customRadius?: string;
  customSpacing?: string;
  fontPairing?: "theme" | "sans" | "serif" | "mono";
  buttonStyle?: "theme" | "outline" | "solid" | "soft" | "pill" | "brutal";
  colorMode?: "theme" | "light" | "dark";
}

/**
 * Returns CSS variables style object for a given theme and optional custom overrides.
 */
export function getThemeCssVariables(
  themeId?: string,
  overrides?: ThemeCssOverrides
): React.CSSProperties {
  const theme = getTheme(themeId);
  const baseTokens = theme.tokens;

  const isDarkOverride = overrides?.colorMode === "dark";
  const darkPalette = isDarkOverride
    ? theme.darkTokens ?? {
        bg: "#0b0b0c",
        bgSubtle: "#141416",
        text: "#f5f5f7",
        textMuted: "#a1a1aa",
        accent: "#f5f5f7",
        border: "#26262b",
      }
    : undefined;

  const t = darkPalette ? { ...baseTokens, ...darkPalette } : baseTokens;
  const isZeroNoise = ["minimal", "mono", "terminal"].includes(theme.id);
  const noiseOpacity =
    t.noiseOpacity !== undefined
      ? t.noiseOpacity
      : isZeroNoise
      ? 0
      : 0.025;

  const resolvedBg = overrides?.customBg || overrides?.bg || t.bg;
  const resolvedText = overrides?.customText || overrides?.text || t.text;
  const resolvedAccent = overrides?.customAccent || overrides?.accent || t.accent;
  const resolvedRadius = overrides?.customRadius || overrides?.radius || t.radius;
  const resolvedSpacing = overrides?.customSpacing || overrides?.spaceWidget || t.spaceWidget;

  let resolvedFontSans = t.fontSans;
  let resolvedFontDisplay = t.fontDisplay;
  if (overrides?.fontPairing === "sans") {
    resolvedFontSans = CORE_TOKENS.fontSans;
    resolvedFontDisplay = CORE_TOKENS.fontSans;
  } else if (overrides?.fontPairing === "serif") {
    resolvedFontSans = 'Georgia, Cambria, "Times New Roman", Times, serif';
    resolvedFontDisplay = CORE_TOKENS.fontDisplay;
  } else if (overrides?.fontPairing === "mono") {
    resolvedFontSans = CORE_TOKENS.fontMono;
    resolvedFontDisplay = CORE_TOKENS.fontMono;
  }

  return {
    "--bg": resolvedBg,
    "--bg-subtle": t.bgSubtle,
    "--text": resolvedText,
    "--text-muted": t.textMuted,
    "--accent": resolvedAccent,
    "--border": t.border,
    "--radius": resolvedRadius,
    "--space-widget": resolvedSpacing,
    "--max-width": t.maxWidth,
    "--font-sans": resolvedFontSans,
    "--font-display": resolvedFontDisplay,
    "--font-mono": t.fontMono || 'var(--font-mono, "JetBrains Mono", monospace)',
    "--noise-opacity": noiseOpacity.toString(),
    backgroundColor: resolvedBg,
    color: resolvedText,
    fontFamily: resolvedFontSans,
  } as React.CSSProperties;
}

export const resolveTheme = getThemeCssVariables;
export const THEMES = SHIPPED_THEMES;

export function getThemeTokens(themeId?: string) {
  const theme = getTheme(themeId);
  const isZeroNoise = ["minimal", "mono", "terminal"].includes(theme.id);
  const noiseOpacity =
    theme.tokens.noiseOpacity !== undefined
      ? theme.tokens.noiseOpacity
      : isZeroNoise
      ? 0
      : 0.025;

  return {
    "--bg": theme.tokens.bg,
    "--bg-subtle": theme.tokens.bgSubtle,
    "--text": theme.tokens.text,
    "--text-muted": theme.tokens.textMuted,
    "--accent": theme.tokens.accent,
    "--border": theme.tokens.border,
    "--radius": theme.tokens.radius,
    "--space-widget": theme.tokens.spaceWidget,
    "--max-width": theme.tokens.maxWidth,
    "--font-sans": theme.tokens.fontSans,
    "--font-display": theme.tokens.fontDisplay,
    "--font-mono": theme.tokens.fontMono || 'var(--font-mono, "JetBrains Mono", monospace)',
    "--noise-opacity": noiseOpacity.toString(),
  };
}

export function getThemeAtmosphereClasses(themeId?: string): string {
  switch (themeId) {
    case "glassmorphism":
      return "bg-gradient-to-tr from-[#312e81] via-[#4c0519] to-[#0f172a] text-white";
    case "terminal":
      return "bg-[#0A0E0A] text-[#00FF41] crt-scanlines font-mono";
    case "cyberpunk":
      return "bg-[#0A0A0F] text-[#00F0FF] font-mono";
    case "paper":
      return "bg-[#FEFAF0] paper-grid text-stone-900 font-serif";
    case "claymorphism":
      return "bg-[#E8F8F5] text-slate-900";
    case "neumorphism":
      return "bg-[#E2E8F0] text-slate-900";
    case "swiss":
      return "bg-white text-black font-sans";
    case "editorial":
      return "bg-[#FAF7F2] text-stone-900 font-serif";
    case "bold":
      return "bg-[#FFFDF8] text-black";
    case "minimal":
      return "bg-white text-black";
    case "mono":
      return "bg-[#18181b] text-[#fafafa] font-mono";
    case "soft":
      return "bg-[#f8f9fa] text-[#1f2937]";
    case "warm":
      return "bg-[#fdfbf7] text-[#2c2420]";
    case "kinetic":
      return "bg-[#121214] text-white";
    case "clean":
    default:
      return "bg-theme-bg text-theme-text";
  }
}


