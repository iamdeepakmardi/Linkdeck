import { describe, it, expect } from "vitest";
import {
  sanitizeUrl,
  sanitizePlainText,
  isAllowedEmbedUrl,
  getEmbedIframeUrl,
} from "@/modules/widgets/security";

describe("Widget Security Sanitization", () => {
  it("allows safe protocols (https, mailto, tel)", () => {
    expect(sanitizeUrl("https://example.com/profile")).toBe("https://example.com/profile");
    expect(sanitizeUrl("mailto:alex@domain.com")).toBe("mailto:alex@domain.com");
    expect(sanitizeUrl("tel:+1234567890")).toBe("tel:+1234567890");
    expect(sanitizeUrl("/relative/path")).toBe("https://linkdeck.dev/relative/path");
  });

  it("blocks dangerous script protocols", () => {
    expect(sanitizeUrl("javascript:alert(1)")).toBe("#");
    expect(sanitizeUrl("data:text/html,<script>alert(1)</script>")).toBe("#");
    expect(sanitizeUrl("vbscript:alert(1)")).toBe("#");
    expect(sanitizeUrl("file:///etc/passwd")).toBe("#");
  });

  it("strips raw HTML tags from user-entered text", () => {
    expect(sanitizePlainText("Hello <b>World</b>")).toBe("Hello World");
    expect(sanitizePlainText('<script>alert("xss")</script>Foo')).toBe("Foo");
    expect(sanitizePlainText('<img src="x" onerror="alert(1)">')).toBe("");
  });

  it("validates allowed embed URLs and rejects arbitrary iframes", () => {
    expect(isAllowedEmbedUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ")).toBe(true);
    expect(isAllowedEmbedUrl("https://youtu.be/dQw4w9WgXcQ")).toBe(true);
    expect(isAllowedEmbedUrl("https://vimeo.com/76979871")).toBe(true);
    expect(isAllowedEmbedUrl("https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT")).toBe(true);
    expect(isAllowedEmbedUrl("https://www.loom.com/share/abc1234567890")).toBe(true);
    expect(isAllowedEmbedUrl("https://cal.com/alex/30min")).toBe(true);
    expect(isAllowedEmbedUrl("https://tally.so/r/w7xYz")).toBe(true);
    expect(isAllowedEmbedUrl("https://www.figma.com/file/abc123/Design")).toBe(true);

    // Reject unapproved domains
    expect(isAllowedEmbedUrl("https://malicious-site.com/frame")).toBe(false);
    expect(isAllowedEmbedUrl("https://phishing.example/embed")).toBe(false);
  });

  it("generates correct embed iframe URLs", () => {
    const ytEmbed = getEmbedIframeUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
    expect(ytEmbed).toBe("https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ");

    const loomEmbed = getEmbedIframeUrl("https://www.loom.com/share/1234567890");
    expect(loomEmbed).toBe("https://www.loom.com/embed/1234567890");
  });
});
