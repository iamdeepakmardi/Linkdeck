import { describe, it, expect } from "vitest";
import { profileSettingsSchema, isReservedUsername } from "@/modules/profile/schema";

describe("Profile & Username Validation", () => {
  it("validates valid usernames", () => {
    const valid = profileSettingsSchema.safeParse({
      name: "Alex",
      avatar: "https://example.com/avatar.png",
      bio: "Hello world",
      username: "alex_dev",
      title: "Alex's Deck",
      seoDescription: "Welcome",
      theme: "clean",
    });
    expect(valid.success).toBe(true);
  });

  it("rejects invalid characters in username", () => {
    const invalid = profileSettingsSchema.safeParse({
      name: "Alex",
      username: "alex dev!",
      theme: "clean",
    });
    expect(invalid.success).toBe(false);
  });

  it("rejects system reserved words as usernames", () => {
    expect(isReservedUsername("api")).toBe(true);
    expect(isReservedUsername("admin")).toBe(true);
    expect(isReservedUsername("dashboard")).toBe(true);
    expect(isReservedUsername("login")).toBe(true);
    expect(isReservedUsername("register")).toBe(true);
    expect(isReservedUsername("settings")).toBe(true);
    expect(isReservedUsername("_next")).toBe(true);
    expect(isReservedUsername("public")).toBe(true);

    // Normal usernames should be permitted
    expect(isReservedUsername("alex")).toBe(false);
    expect(isReservedUsername("deepak")).toBe(false);
    expect(isReservedUsername("designer_jane")).toBe(false);
  });

  it("enforces reserved words in schema parsing", () => {
    const reservedAttempt = profileSettingsSchema.safeParse({
      name: "Admin User",
      username: "admin",
      theme: "clean",
    });
    expect(reservedAttempt.success).toBe(false);
    if (!reservedAttempt.success) {
      expect(reservedAttempt.error.issues[0]?.message).toMatch(/reserved/i);
    }
  });
});
