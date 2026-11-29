import { describe, it, expect } from "vitest";
import { staticTransformUrl } from "@/modules/integrations/url-transform";
import { getDomainMeta } from "@/modules/integrations/domain-registry";
import { parseOGFromHtml } from "@/modules/integrations/og-scraper";
import { resolveInitialUsername } from "@/modules/auth/user";

describe("Zero-Connector Integration Engine & Auth Username Resolution", () => {
  it("resolves static iframe transforms with 0ms network overhead", () => {
    const cal = staticTransformUrl("https://cal.com/alex/30min");
    expect(cal.matched).toBe(true);
    expect(cal.provider).toBe("cal");
    expect(cal.iframeSrc).toBe("https://cal.com/alex/30min?embed=true");

    const tally = staticTransformUrl("https://tally.so/r/w7xYz");
    expect(tally.matched).toBe(true);
    expect(tally.provider).toBe("tally");
    expect(tally.iframeSrc).toContain("tally.so/embed/w7xYz");

    const spotify = staticTransformUrl("https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT");
    expect(spotify.matched).toBe(true);
    expect(spotify.iframeFixedHeight).toBe(152);
  });

  it("recognizes payment, scheduling, and developer domains", () => {
    const stripe = getDomainMeta("https://buy.stripe.com/test_123");
    expect(stripe?.provider).toBe("stripe");
    expect(stripe?.badge?.variant).toBe("payment");

    const cal = getDomainMeta("https://cal.com/deepak");
    expect(cal?.provider).toBe("cal");
    expect(cal?.badge?.variant).toBe("schedule");

    const npm = getDomainMeta("https://www.npmjs.com/package/zod");
    expect(npm?.provider).toBe("npm");
  });

  it("parses Open Graph head metadata and resolves relative image URLs", () => {
    const html = `
      <html><head>
        <meta property="og:title" content="Linkdeck Studio &amp; Edge" />
        <meta property="og:description" content="Modular creator platform" />
        <meta property="og:image" content="/og.png" />
        <link rel="icon" href="/favicon.svg" />
      </head><body></body></html>
    `;
    const og = parseOGFromHtml(html, "https://linkdeck.dev/alex");
    expect(og.title).toBe("Linkdeck Studio & Edge");
    expect(og.description).toBe("Modular creator platform");
    expect(og.image).toBe("https://linkdeck.dev/og.png");
    expect(og.favicon).toBe("https://linkdeck.dev/favicon.svg");
  });

  it("prefers valid claimed_username over email prefix during user provisioning", () => {
    expect(resolveInitialUsername("alex.rivera@gmail.com", "custom_handle")).toBe(
      "custom_handle"
    );
    expect(resolveInitialUsername("alex.rivera@gmail.com", "admin")).toBe("alexrivera");
    expect(resolveInitialUsername("alex@gmail.com", undefined)).toBe("alex");
  });
});
