import { z } from "zod";

const hexColorRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;

export const themeCustomizationSchema = z.object({
  themeId: z
    .enum([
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
    ])
    .default("clean"),
  customBg: z.string().regex(hexColorRegex, "Invalid hex color").optional().or(z.literal("")),
  customText: z.string().regex(hexColorRegex, "Invalid hex color").optional().or(z.literal("")),
  customAccent: z.string().regex(hexColorRegex, "Invalid hex color").optional().or(z.literal("")),
  customRadius: z.enum(["0px", "4px", "6px", "8px", "12px", "16px", "20px", "28px"]).optional(),
  customSpacing: z.enum(["12px", "16px", "20px", "24px"]).optional(),
  fontPairing: z.enum(["theme", "sans", "serif", "mono"]).optional(),
  buttonStyle: z.enum(["theme", "outline", "solid", "soft", "pill", "brutal"]).optional(),
  colorMode: z.enum(["theme", "light", "dark"]).optional(),
});

export type ThemeCustomizationInput = z.infer<typeof themeCustomizationSchema>;
