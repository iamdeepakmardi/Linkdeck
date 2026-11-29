import { describe, it, expect } from "vitest";
import { canUseFeature, getPlanLimits } from "@/modules/billing/entitlements";
import { buildObjectiveWidgets, EXPANSION_OBJECTIVES } from "@/modules/expansion/objectives";
import { profileHeaderContentSchema } from "@/modules/widgets/definitions/profile-header";

describe("Phase 3: Carrd & Bio Sites Parity (Multi-Page, Bento, Branding, Hero)", () => {
  it("enforces free vs pro plan limits and entitlements", () => {
    const free = getPlanLimits("free");
    const pro = getPlanLimits("pro");

    expect(free.maxPages).toBe(3);
    expect(pro.maxPages).toBeGreaterThan(free.maxPages);
    expect(canUseFeature("free", "customDomain")).toBe(false);
    expect(canUseFeature("pro", "customDomain")).toBe(true);
    expect(canUseFeature("free", "hideBranding")).toBe(false);
    expect(canUseFeature("pro", "hideBranding")).toBe(true);
  });

  it("includes Creator Bento Grid starter template with half-width widgets", () => {
    const bento = EXPANSION_OBJECTIVES.find((o) => o.id === "creator-bento");
    expect(bento).toBeDefined();

    const widgets = buildObjectiveWidgets("creator-bento");
    expect(widgets.length).toBeGreaterThanOrEqual(5);
    const halfWidgets = widgets.filter((w) => w?.settings && (w.settings as Record<string, unknown>)._width === "half");
    expect(halfWidgets.length).toBe(2);
  });

  it("validates cover banner, verified badge, location, pronouns, and navTabs on ProfileHeader", () => {
    const parsed = profileHeaderContentSchema.safeParse({
      name: "Alex Rivera",
      bio: "Product Designer",
      coverUrl: "https://example.com/cover.jpg",
      location: "Tokyo",
      pronouns: "they/them",
      verified: true,
      navTabs: [
        { id: "t1", label: "Work", url: "#work" },
        { id: "t2", label: "Shop", url: "https://example.com/shop" },
      ],
    });
    expect(parsed.success).toBe(true);
  });
});
