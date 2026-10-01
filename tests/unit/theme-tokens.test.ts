import { describe, it, expect } from "vitest";
import {
  THEMES,
  SHIPPED_THEMES,
  getThemeTokens,
  resolveTheme,
  getThemeAtmosphereClasses,
} from "@/modules/themes/tokens";

describe("Theme System & Clean Theme Verification", () => {
  it("provides Clean as the default first-class theme", () => {
    const clean = THEMES.clean;
    expect(clean).toBeDefined();
    expect(clean.id).toBe("clean");
    expect(clean.name).toContain("Clean");
  });

  it("strictly implements Clean theme tokens matching §9.1 specifications", () => {
    const tokens = THEMES.clean.tokens;
    expect(tokens.bg).toBe("#ffffff");
    expect(tokens.bgSubtle).toBe("#f7f7f8");
    expect(tokens.text).toBe("#111113");
    expect(tokens.textMuted).toBe("#5b5b66");
    expect(tokens.accent).toBe("#111113");
    expect(tokens.border).toBe("#e7e7ea");
    expect(tokens.radius).toBe("12px");
    expect(tokens.spaceWidget).toBe("20px");
    expect(tokens.maxWidth).toBe("640px");
    expect(tokens.fontSans).toContain("Inter");
  });

  it("ships all 15 planned themes with complete token sets and atmosphere classes", () => {
    const expectedThemes = [
      "clean",
      "minimal",
      "editorial",
      "soft",
      "bold",
      "terminal",
      "warm",
      "mono",
      "glassmorphism",
      "neumorphism",
      "claymorphism",
      "swiss",
      "cyberpunk",
      "paper",
      "kinetic",
    ];

    expect(Object.keys(SHIPPED_THEMES).length).toBe(15);

    for (const themeId of expectedThemes) {
      const theme = THEMES[themeId];
      expect(theme, `Theme ${themeId} should exist in THEMES`).toBeDefined();
      expect(theme.tokens.bg).toBeDefined();
      expect(theme.tokens.text).toBeDefined();
      expect(theme.tokens.border).toBeDefined();
      expect(theme.tokens.radius).toBeDefined();
      expect(theme.tokens.maxWidth).toBeDefined();

      const atmosphere = getThemeAtmosphereClasses(themeId);
      expect(atmosphere).toBeDefined();
      expect(typeof atmosphere).toBe("string");
    }
  });

  it("generates CSS variable declarations correctly", () => {
    const cssVars = getThemeTokens("clean");
    expect(cssVars["--bg"]).toBe("#ffffff");
    expect(cssVars["--text"]).toBe("#111113");
    expect(cssVars["--border"]).toBe("#e7e7ea");
    expect(cssVars["--radius"]).toBe("12px");
    expect(cssVars["--max-width"]).toBe("640px");
  });

  it("resolves terminal theme correctly and returns terminal tokens, not Clean tokens", () => {
    const terminalVars = resolveTheme("terminal") as Record<string, string>;
    const cleanVars = resolveTheme("clean") as Record<string, string>;

    expect(terminalVars["--bg"]).toBe("#0d1117");
    expect(terminalVars["--text"]).toBe("#58a6ff");
    expect(terminalVars["--accent"]).toBe("#3fb950");
    expect(terminalVars["--border"]).toBe("#30363d");
    expect(terminalVars["--radius"]).toBe("6px");
    expect(terminalVars["--font-sans"]).toContain("monospace");

    // Must not default to Clean tokens
    expect(terminalVars["--bg"]).not.toBe(cleanVars["--bg"]);
    expect(terminalVars["--text"]).not.toBe(cleanVars["--text"]);
    expect(terminalVars["--accent"]).not.toBe(cleanVars["--accent"]);
  });
});
