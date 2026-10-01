import { z } from "zod";

export const RESERVED_USERNAMES = new Set([
  "admin",
  "administrator",
  "api",
  "app",
  "assets",
  "auth",
  "billing",
  "dashboard",
  "editor",
  "explore",
  "favicon",
  "health",
  "help",
  "home",
  "inbox",
  "legal",
  "login",
  "logout",
  "metrics",
  "next",
  "not-found",
  "privacy",
  "public",
  "register",
  "reset",
  "robots",
  "root",
  "security",
  "settings",
  "signin",
  "signout",
  "signup",
  "sitemap",
  "static",
  "status",
  "submissions",
  "support",
  "terms",
  "user",
  "users",
  "verify",
  "webhook",
  "webhooks",
  "_next",
]);

export function isReservedUsername(username: string): boolean {
  return RESERVED_USERNAMES.has(username.toLowerCase());
}

export const usernameSchema = z
  .string()
  .trim()
  .min(3, "Username must be at least 3 characters")
  .max(30, "Username must be at most 30 characters")
  .toLowerCase()
  .regex(
    /^[a-z0-9][a-z0-9_-]*[a-z0-9]$/,
    "Username can only contain lowercase letters, numbers, hyphens, and underscores, and cannot start or end with a hyphen/underscore"
  )
  .refine((val) => !RESERVED_USERNAMES.has(val), {
    message: "This username is reserved and cannot be claimed.",
  });

export const profileSettingsSchema = z.object({
  name: z.string().trim().min(1, "Name cannot be empty").max(100),
  avatar: z.string().trim().url().or(z.literal("")).optional(),
  bio: z.string().trim().max(300, "Bio cannot exceed 300 characters").optional(),
  username: usernameSchema,
  title: z.string().trim().max(100, "Page title cannot exceed 100 characters").optional(),
  seoDescription: z
    .string()
    .trim()
    .max(200, "SEO description cannot exceed 200 characters")
    .optional(),
  theme: z.string().default("clean"),
});

export type ProfileSettingsInput = z.infer<typeof profileSettingsSchema>;
