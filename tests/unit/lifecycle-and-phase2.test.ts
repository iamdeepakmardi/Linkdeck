import { describe, it, expect } from "vitest";
import {
  getScheduleStatus,
  hashGatePasscode,
  isWidgetActiveAt,
  verifyGatePasscode,
} from "@/modules/widgets/lifecycle";
import { SOCIAL_PLATFORMS, socialLinksContentSchema } from "@/modules/widgets/definitions/social-links";
import { linkButtonContentSchema, linkButtonSettingsSchema } from "@/modules/widgets/definitions/link-button";
import { imageGallerySettingsSchema } from "@/modules/widgets/definitions/image-gallery";

describe("Phase 2: Widget Lifecycle, Gating & Linktree/Campsite Parity", () => {
  it("enforces scheduled_start and scheduled_end visibility windows", () => {
    const now = new Date("2026-11-27T12:00:00Z");

    expect(isWidgetActiveAt({ enabled: false }, now)).toBe(false);
    expect(
      isWidgetActiveAt(
        { enabled: true, scheduled_start: "2026-11-28T00:00:00Z" },
        now
      )
    ).toBe(false);
    expect(
      getScheduleStatus(
        { enabled: true, scheduled_start: "2026-11-28T00:00:00Z" },
        now
      )
    ).toBe("scheduled");

    expect(
      isWidgetActiveAt(
        { enabled: true, scheduled_end: "2026-11-26T00:00:00Z" },
        now
      )
    ).toBe(false);
    expect(
      getScheduleStatus(
        { enabled: true, scheduled_end: "2026-11-26T00:00:00Z" },
        now
      )
    ).toBe("expired");

    expect(
      isWidgetActiveAt(
        {
          enabled: true,
          scheduled_start: "2026-11-27T00:00:00Z",
          scheduled_end: "2026-11-28T00:00:00Z",
        },
        now
      )
    ).toBe(true);
  });

  it("hashes and verifies widget gate passcodes securely", async () => {
    const widgetId = "11111111-1111-1111-1111-111111111111";
    const hash = await hashGatePasscode("vip-2026", widgetId);

    expect(hash).toMatch(/^[a-f0-9]{64}$/);
    expect(await verifyGatePasscode("vip-2026", widgetId, hash)).toBe(true);
    expect(await verifyGatePasscode("wrong-pass", widgetId, hash)).toBe(false);
    expect(await verifyGatePasscode("vip-2026", "other-widget", hash)).toBe(false);
  });

  it("supports 20 social platforms and carousel gallery mode", () => {
    expect(SOCIAL_PLATFORMS.length).toBe(20);
    const parsedSocial = socialLinksContentSchema.safeParse({
      links: [
        { id: "1", platform: "tiktok", url: "https://tiktok.com/@alex" },
        { id: "2", platform: "bluesky", url: "https://bsky.app/profile/alex" },
        { id: "3", platform: "kofi", url: "https://ko-fi.com/alex" },
      ],
    });
    expect(parsedSocial.success).toBe(true);

    const parsedGallery = imageGallerySettingsSchema.safeParse({
      columns: "carousel",
      aspectRatio: "16/9",
    });
    expect(parsedGallery.success).toBe(true);
  });

  it("validates LinkButton thumbnails, badges, animations, and smart resolvedData", () => {
    const content = linkButtonContentSchema.safeParse({
      title: "Launch Deal",
      url: "https://example.com",
      badgeText: "HOT",
      thumbnailUrl: "https://example.com/thumb.png",
    });
    expect(content.success).toBe(true);

    const settings = linkButtonSettingsSchema.safeParse({
      animation: "wiggle",
      smartMode: true,
    });
    expect(settings.success).toBe(true);
  });
});
