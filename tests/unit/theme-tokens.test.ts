import { describe, it, expect } from "vitest";
import { THEMES, getThemeTokens } from "@/modules/themes/tokens";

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

  it("ships all 8 planned themes with complete token sets", () => {
    const expectedThemes = [
      "clean",
      "minimal",
      "editorial",
      "soft",
      "bold",
      "terminal",
      "warm",
      "mono",
    ];

    for (const themeId of expectedThemes) {
      const theme = THEMES[themeId];
      expect(theme, `Theme ${themeId} should exist`).toBeDefined();
      expect(theme.tokens.bg).toBeDefined();
      expect(theme.tokens.text).toBeDefined();
      expect(theme.tokens.border).toBeDefined();
      expect(theme.tokens.radius).toBeDefined();
      expect(theme.tokens.maxWidth).toBeDefined();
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
});
