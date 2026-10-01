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
  };
  darkTokens?: Partial<ThemeDefinition["tokens"]>;
}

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
      fontDisplay: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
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
      fontDisplay: 'Georgia, Cambria, "Times New Roman", Times, serif',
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
      fontDisplay: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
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
    },
  },
};

export function getTheme(themeId?: string): ThemeDefinition {
  if (!themeId || !SHIPPED_THEMES[themeId]) {
    return SHIPPED_THEMES.clean;
  }
  return SHIPPED_THEMES[themeId];
}

/**
 * Returns CSS variables style object for a given theme and optional custom overrides.
 */
export function getThemeCssVariables(
  themeId?: string,
  overrides?: {
    bg?: string;
    text?: string;
    accent?: string;
    radius?: string;
    spaceWidget?: string;
  }
): React.CSSProperties {
  const theme = getTheme(themeId);
  const t = theme.tokens;

  return {
    "--bg": overrides?.bg || t.bg,
    "--bg-subtle": t.bgSubtle,
    "--text": overrides?.text || t.text,
    "--text-muted": t.textMuted,
    "--accent": overrides?.accent || t.accent,
    "--border": t.border,
    "--radius": overrides?.radius || t.radius,
    "--space-widget": overrides?.spaceWidget || t.spaceWidget,
    "--max-width": t.maxWidth,
    "--font-sans": t.fontSans,
    "--font-display": t.fontDisplay,
    fontFamily: t.fontSans,
  } as React.CSSProperties;
}

export const resolveTheme = getThemeCssVariables;
export const THEMES = SHIPPED_THEMES;

export function getThemeTokens(themeId?: string) {
  const theme = getTheme(themeId);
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
  };
}

