import { describe, it, expect } from "vitest";
import {
  WIDGET_REGISTRY,
  getWidgetDefinition,
  validateWidgetContent,
} from "@/modules/widgets/registry";

describe("Widget Registry & Schema Validation", () => {
  it("registers all widget definitions including Linktree/Campsite/Beacons parity widgets", () => {
    const registeredTypes = Object.keys(WIDGET_REGISTRY);
    expect(registeredTypes.length).toBe(23);
    expect(registeredTypes).toContain("profileHeader");
    expect(registeredTypes).toContain("linkButton");
    expect(registeredTypes).toContain("linkGroup");
    expect(registeredTypes).toContain("socialLinks");
    expect(registeredTypes).toContain("divider");
    expect(registeredTypes).toContain("spacer");
    expect(registeredTypes).toContain("text");
    expect(registeredTypes).toContain("image");
    expect(registeredTypes).toContain("imageGallery");
    expect(registeredTypes).toContain("projectCard");
    expect(registeredTypes).toContain("video");
    expect(registeredTypes).toContain("services");
    expect(registeredTypes).toContain("testimonials");
    expect(registeredTypes).toContain("contactForm");
    expect(registeredTypes).toContain("customEmbed");
    expect(registeredTypes).toContain("faq");
    expect(registeredTypes).toContain("countdown");
    expect(registeredTypes).toContain("banner");
    expect(registeredTypes).toContain("newsletter");
    expect(registeredTypes).toContain("tipJar");
    expect(registeredTypes).toContain("digitalProduct");
    expect(registeredTypes).toContain("booking");
    expect(registeredTypes).toContain("mediaKit");
  });

  it("validates and parses default widget contents correctly", () => {
    for (const [type, def] of Object.entries(WIDGET_REGISTRY)) {
      const parsed = def.contentSchema.safeParse(def.defaultContent);
      expect(
        parsed.success,
        `Default content for widget ${type} should pass schema validation`
      ).toBe(true);
    }
  });

  it("gracefully falls back to default content on corrupt or missing widget data", () => {
    const corruptContent = { randomGibberish: 12345 };
    const validated = validateWidgetContent("linkButton", corruptContent, 1);
    expect(validated).toBeDefined();
    // Default linkButton title and url
    expect(validated.title).toBe("Read My Latest Essay");
    expect(validated.url).toBe("https://example.com/essay");
  });

  it("handles unknown widget types without throwing", () => {
    const def = getWidgetDefinition("nonExistentWidgetType");
    expect(def).toBeUndefined();
  });
});
