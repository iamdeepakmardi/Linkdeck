/**
 * oEmbed resolution for Linkdeck's Zero-Connector Integration Engine.
 * All endpoints listed here are public and require no authentication tokens.
 * Results are cached with a 24-hour s-maxage at the route handler level.
 */

export interface OEmbedResponse {
  type: "rich" | "video" | "photo" | "link";
  title?: string;
  author_name?: string;
  provider_name?: string;
  thumbnail_url?: string;
  thumbnail_width?: number;
  thumbnail_height?: number;
  html?: string;
  width?: number;
  height?: number;
  url?: string;
}

export interface OEmbedResult {
  matched: boolean;
  provider: string;
  data?: OEmbedResponse;
  iframeSrc?: string;
  iframeAspectRatio?: string;
}

type OEmbedEndpoint = {
  name: string;
  provider: string;
  pattern: RegExp;
  buildEndpointUrl: (url: string) => string;
  /** If true, we extract iframe src from `html` instead of building one ourselves */
  useHtmlSrc?: boolean;
  /** Static iframe builder (avoids parsing HTML if possible) */
  buildIframeSrc?: (url: string, match: RegExpMatchArray) => string;
  aspectRatio?: string;
};

const OEMBED_ENDPOINTS: OEmbedEndpoint[] = [
  // ─── YouTube ─────────────────────────────────────────────────────────────────
  {
    name: "YouTube",
    provider: "youtube",
    pattern:
      /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    buildEndpointUrl: (url) =>
      `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`,
    buildIframeSrc: (_url, match) =>
      `https://www.youtube-nocookie.com/embed/${match[1]}`,
    aspectRatio: "16/9",
  },

  // ─── Vimeo ───────────────────────────────────────────────────────────────────
  {
    name: "Vimeo",
    provider: "vimeo",
    pattern: /(?:https?:\/\/)?(?:www\.)?vimeo\.com\/(?:video\/)?([0-9]+)/,
    buildEndpointUrl: (url) =>
      `https://vimeo.com/api/oembed.json?url=${encodeURIComponent(url)}`,
    buildIframeSrc: (_url, match) =>
      `https://player.vimeo.com/video/${match[1]}`,
    aspectRatio: "16/9",
  },

  // ─── Spotify ─────────────────────────────────────────────────────────────────
  {
    name: "Spotify",
    provider: "spotify",
    pattern:
      /(?:https?:\/\/)?open\.spotify\.com\/(track|album|playlist|episode|show|artist)\/([a-zA-Z0-9]+)/,
    buildEndpointUrl: (url) =>
      `https://open.spotify.com/oembed?url=${encodeURIComponent(url)}`,
    buildIframeSrc: (_url, match) =>
      `https://open.spotify.com/embed/${match[1]}/${match[2]}`,
    aspectRatio: "1/1",
  },

  // ─── SoundCloud ──────────────────────────────────────────────────────────────
  {
    name: "SoundCloud",
    provider: "soundcloud",
    pattern:
      /(?:https?:\/\/)?(?:www\.)?soundcloud\.com\/([a-zA-Z0-9_-]+\/[a-zA-Z0-9_-]+)/,
    buildEndpointUrl: (url) =>
      `https://soundcloud.com/oembed?url=${encodeURIComponent(url)}&format=json`,
    useHtmlSrc: true,
    aspectRatio: "16/9",
  },

  // ─── TikTok ──────────────────────────────────────────────────────────────────
  {
    name: "TikTok",
    provider: "tiktok",
    pattern:
      /(?:https?:\/\/)?(?:www\.)?tiktok\.com\/@[a-zA-Z0-9_.]+\/video\/([0-9]+)/,
    buildEndpointUrl: (url) =>
      `https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`,
    useHtmlSrc: true,
    aspectRatio: "9/16",
  },

  // ─── Reddit ──────────────────────────────────────────────────────────────────
  {
    name: "Reddit",
    provider: "reddit",
    pattern:
      /(?:https?:\/\/)?(?:www\.)?reddit\.com\/r\/[a-zA-Z0-9_]+\/comments\/[a-zA-Z0-9]+/,
    buildEndpointUrl: (url) =>
      `https://www.reddit.com/oembed?url=${encodeURIComponent(url)}`,
    useHtmlSrc: true,
    aspectRatio: "1/1",
  },

  // ─── CodePen ─────────────────────────────────────────────────────────────────
  {
    name: "CodePen",
    provider: "codepen",
    pattern:
      /(?:https?:\/\/)?(?:www\.)?codepen\.io\/([a-zA-Z0-9_-]+)\/(?:pen|full|embed)\/([a-zA-Z0-9]+)/,
    buildEndpointUrl: (url) =>
      `https://codepen.io/api/oembed?url=${encodeURIComponent(url)}&format=json`,
    buildIframeSrc: (_url, match) =>
      `https://codepen.io/${match[1]}/embed/${match[2]}?height=400&theme-id=dark&default-tab=result`,
    aspectRatio: "16/9",
  },

  // ─── Twitter/X (public embeds) ───────────────────────────────────────────────
  {
    name: "Twitter",
    provider: "x",
    pattern:
      /(?:https?:\/\/)?(?:www\.)?(?:twitter\.com|x\.com)\/[a-zA-Z0-9_]+\/status\/([0-9]+)/,
    buildEndpointUrl: (url) =>
      `https://publish.twitter.com/oembed?url=${encodeURIComponent(url)}&dnt=true`,
    useHtmlSrc: true,
    aspectRatio: "1/1",
  },
];

/** Extracts iframe src from an oEmbed html string (regex-based, no DOMParser). */
function extractSrcFromHtml(html: string): string | undefined {
  const match = html.match(/src=["']([^"']+)["']/i);
  return match?.[1];
}

/**
 * Resolves a URL through the oEmbed registry.
 * Returns `{ matched: false }` if no endpoint fires.
 *
 * NOTE: This function performs a single outbound fetch per call.
 * The route handler is responsible for caching (24h s-maxage).
 */
export async function resolveOEmbed(rawUrl: string): Promise<OEmbedResult> {
  const trimmed = rawUrl.trim();

  for (const endpoint of OEMBED_ENDPOINTS) {
    const match = trimmed.match(endpoint.pattern);
    if (!match) continue;

    // If we can build the iframe src statically, skip the fetch for speed.
    if (endpoint.buildIframeSrc) {
      // Still fetch oEmbed for metadata (title, thumbnail) but don't await it
      // in the critical path — we return immediately with the known src.
      const iframeSrc = endpoint.buildIframeSrc(trimmed, match);

      // Non-blocking metadata fetch (best effort)
      let data: OEmbedResponse | undefined;
      try {
        const res = await fetch(endpoint.buildEndpointUrl(trimmed), {
          signal: AbortSignal.timeout(3500),
          headers: { "User-Agent": "Linkdeck/1.0 oEmbed-Resolver" },
          next: { revalidate: 86400 }, // Next.js 15 fetch cache
        });
        if (res.ok) data = (await res.json()) as OEmbedResponse;
      } catch {
        // metadata fetch failed — still serve the static embed
      }

      return {
        matched: true,
        provider: endpoint.provider,
        data,
        iframeSrc,
        iframeAspectRatio: endpoint.aspectRatio,
      };
    }

    // Full oEmbed fetch path (endpoints where we need HTML to extract src)
    try {
      const res = await fetch(endpoint.buildEndpointUrl(trimmed), {
        signal: AbortSignal.timeout(3500),
        headers: { "User-Agent": "Linkdeck/1.0 oEmbed-Resolver" },
        next: { revalidate: 86400 },
      });

      if (!res.ok) continue;

      const data = (await res.json()) as OEmbedResponse;

      let iframeSrc: string | undefined;
      if (endpoint.useHtmlSrc && data.html) {
        iframeSrc = extractSrcFromHtml(data.html);
      }

      return {
        matched: true,
        provider: endpoint.provider,
        data,
        iframeSrc,
        iframeAspectRatio: endpoint.aspectRatio,
      };
    } catch {
      continue;
    }
  }

  return { matched: false, provider: "", data: undefined };
}

/** Returns true if a URL is matched by any registered oEmbed provider. */
export function matchesOEmbed(rawUrl: string): {
  matched: boolean;
  provider: string;
} {
  const trimmed = rawUrl.trim();
  for (const endpoint of OEMBED_ENDPOINTS) {
    if (trimmed.match(endpoint.pattern)) {
      return { matched: true, provider: endpoint.provider };
    }
  }
  return { matched: false, provider: "" };
}
