import { z } from "zod";

const hexColorRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;

export const themeCustomizationSchema = z.object({
  themeId: z
    .enum(["clean", "minimal", "editorial", "soft", "bold", "terminal", "warm", "mono"])
    .default("clean"),
  customBg: z.string().regex(hexColorRegex, "Invalid hex color").optional().or(z.literal("")),
  customText: z.string().regex(hexColorRegex, "Invalid hex color").optional().or(z.literal("")),
  customAccent: z.string().regex(hexColorRegex, "Invalid hex color").optional().or(z.literal("")),
  customRadius: z.enum(["0px", "6px", "12px", "20px"]).optional(),
  customSpacing: z.enum(["12px", "16px", "20px", "24px"]).optional(),
});

export type ThemeCustomizationInput = z.infer<typeof themeCustomizationSchema>;
