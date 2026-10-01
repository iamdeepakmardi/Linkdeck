/**
 * Security helpers for widget URLs, text sanitization, and iframe embed allowlists (§7.3).
 */

const ALLOWED_PROTOCOLS = new Set(["https:", "mailto:", "tel:"]);

/**
 * Validates external URLs against a strict allowlist.
 * Explicitly rejects javascript:, data:, and insecure protocols.
 */
export function sanitizeUrl(urlStr?: string): string {
  if (!urlStr) return "#";
  const trimmed = urlStr.trim();
  if (trimmed === "" || trimmed === "#") return "#";

  try {
    const parsed = new URL(trimmed, "https://linkdeck.dev");
    if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
      return "#";
    }
    // Return standard sanitized string
    return parsed.protocol === "https:" ? parsed.href : trimmed;
  } catch {
    return "#";
  }
}

/**
 * Sanitizes plain text by stripping HTML tags to prevent user-supplied script execution.
 */
export function sanitizePlainText(input?: string): string {
  if (!input) return "";
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, "")
    .replace(/<[^>]*>?/gm, "")
    .replace(/javascript:/gi, "")
    .trim();
}

export interface EmbedProvider {
  name: string;
  pattern: RegExp;
  getEmbedUrl: (match: RegExpMatchArray) => string;
}

export const ALLOWED_EMBED_PROVIDERS: EmbedProvider[] = [
  {
    name: "YouTube",
    pattern:
      /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    getEmbedUrl: (match) => `https://www.youtube-nocookie.com/embed/${match[1]}`,
  },
  {
    name: "Vimeo",
    pattern: /(?:https?:\/\/)?(?:www\.)?vimeo\.com\/(?:video\/)?([0-9]+)/,
    getEmbedUrl: (match) => `https://player.vimeo.com/video/${match[1]}`,
  },
  {
    name: "Spotify",
    pattern:
      /(?:https?:\/\/)?(?:open\.)?spotify\.com\/(track|album|playlist|episode|show)\/([a-zA-Z0-9]+)/,
    getEmbedUrl: (match) => `https://open.spotify.com/embed/${match[1]}/${match[2]}`,
  },
  {
    name: "SoundCloud",
    pattern: /(?:https?:\/\/)?(?:www\.)?soundcloud\.com\/([a-zA-Z0-9_-]+\/[a-zA-Z0-9_-]+)/,
    getEmbedUrl: (match) =>
      `https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/${encodeURIComponent(match[1])}&color=%23111113&auto_play=false&hide_related=true`,
  },
  {
    name: "Loom",
    pattern: /(?:https?:\/\/)?(?:www\.)?loom\.com\/share\/([a-zA-Z0-9]+)/,
    getEmbedUrl: (match) => `https://www.loom.com/embed/${match[1]}`,
  },
];

/**
 * Transforms an untrusted user input URL into an authorized, safe sandbox embed URL if it matches the allowlist.
 */
export function getSafeEmbedUrl(urlStr: string): {
  isAllowed: boolean;
  providerName?: string;
  embedUrl?: string;
} {
  const trimmed = urlStr.trim();
  for (const provider of ALLOWED_EMBED_PROVIDERS) {
    const match = trimmed.match(provider.pattern);
    if (match) {
      return {
        isAllowed: true,
        providerName: provider.name,
        embedUrl: provider.getEmbedUrl(match),
      };
    }
  }

  return { isAllowed: false };
}

export function isAllowedEmbedUrl(urlStr: string): boolean {
  return getSafeEmbedUrl(urlStr).isAllowed;
}

export function getEmbedIframeUrl(urlStr: string): string | undefined {
  return getSafeEmbedUrl(urlStr).embedUrl;
}

