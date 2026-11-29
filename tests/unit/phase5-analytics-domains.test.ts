import { describe, it, expect } from "vitest";
import {
  detectDeviceType,
  extractUtmParams,
  parseReferrerDomain,
  topBreakdown,
} from "@/modules/analytics/attribution";
import {
  isPrimaryAppHost,
  normalizeCustomDomain,
} from "@/modules/domains/utils";

describe("Phase 5: Analytics Attribution & Custom Domains", () => {
  it("parses referrer domains, device types, and UTM parameters cleanly", () => {
    expect(parseReferrerDomain("https://www.google.com/search?q=linkdeck")).toBe("google.com");
    expect(parseReferrerDomain("")).toBeNull();

    expect(
      detectDeviceType("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Mobile/15E148")
    ).toBe("mobile");
    expect(
      detectDeviceType("Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X)")
    ).toBe("tablet");
    expect(
      detectDeviceType("Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0)")
    ).toBe("desktop");

    const utms = extractUtmParams(
      "https://linkdeck.dev/alex?utm_source=twitter&utm_medium=bio&utm_campaign=launch_2026"
    );
    expect(utms).toEqual({
      utm_source: "twitter",
      utm_medium: "bio",
      utm_campaign: "launch_2026",
    });
  });

  it("aggregates top attribution breakdowns in descending order", () => {
    const rows = topBreakdown(
      ["twitter.com", "github.com", "twitter.com", null, "twitter.com", "github.com"],
      "Direct"
    );
    expect(rows[0]).toEqual({ label: "twitter.com", count: 3 });
    expect(rows[1]).toEqual({ label: "github.com", count: 2 });
    expect(rows[2]).toEqual({ label: "Direct", count: 1 });
  });

  it("normalizes custom domains and distinguishes primary app hosts", () => {
    expect(normalizeCustomDomain("https://www.Links.Alex.dev/about")).toBe("links.alex.dev");
    expect(normalizeCustomDomain("invalid domain!")).toBeNull();

    expect(isPrimaryAppHost("localhost:3000")).toBe(true);
    expect(isPrimaryAppHost("linkdeck-preview.deepakmardi22.workers.dev")).toBe(true);
    expect(isPrimaryAppHost("links.alex.dev", "https://linkdeck.dev")).toBe(false);
  });
});
