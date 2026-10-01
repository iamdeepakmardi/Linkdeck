/**
 * Zero-network URL transforms for Linkdeck's Zero-Connector Integration Engine.
 * Pure regex/string operations — no network calls, no API keys, 0ms latency.
 */

export interface TransformResult {
  matched: boolean;
  provider: string;
  iframeSrc: string;
  iframeAspectRatio: string;
  /** Height in px if fixed-height player (e.g. Spotify bar) */
  iframeFixedHeight?: number;
  title?: string;
}

type TransformRule = {
  name: string;
  pattern: RegExp;
  transform: (match: RegExpMatchArray, url: URL) => Omit<TransformResult, 'matched'>;
};

const TRANSFORM_RULES: TransformRule[] = [
  // ─── Cal.com ────────────────────────────────────────────────────────────────
  {
    name: 'cal',
    pattern: /^(?:https?:\/\/)?cal\.com\/([a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*)/,
    transform: (match) => ({
      provider: 'cal',
      iframeSrc: `https://cal.com/${match[1]}?embed=true`,
      iframeAspectRatio: '4/3',
      title: `Schedule with ${match[1]}`,
    }),
  },

  // ─── Calendly ────────────────────────────────────────────────────────────────
  {
    name: 'calendly',
    pattern: /^(?:https?:\/\/)?(?:www\.)?calendly\.com\/([a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]*)?)/,
    transform: (match) => ({
      provider: 'calendly',
      iframeSrc: `https://calendly.com/${match[1]}?embed_domain=linkdeck.dev&embed_type=Inline`,
      iframeAspectRatio: '4/3',
      title: `Book time with ${match[1]}`,
    }),
  },

  // ─── Tally ───────────────────────────────────────────────────────────────────
  {
    name: 'tally',
    pattern: /^(?:https?:\/\/)?tally\.so\/r\/([a-zA-Z0-9]+)/,
    transform: (match) => ({
      provider: 'tally',
      iframeSrc: `https://tally.so/embed/${match[1]}?alignLeft=1&hideTitle=1&transparentBackground=1`,
      iframeAspectRatio: '4/3',
      title: 'Tally Form',
    }),
  },

  // ─── Typeform ────────────────────────────────────────────────────────────────
  {
    name: 'typeform',
    pattern: /^(?:https?:\/\/)?(?:www\.)?typeform\.com\/to\/([a-zA-Z0-9]+)/,
    transform: (match) => ({
      provider: 'typeform',
      iframeSrc: `https://form.typeform.com/to/${match[1]}?typeform-embed=embed-widget`,
      iframeAspectRatio: '4/3',
      title: 'Typeform',
    }),
  },

  // ─── Google Forms ────────────────────────────────────────────────────────────
  {
    name: 'google_forms',
    pattern: /^(?:https?:\/\/)?docs\.google\.com\/forms\/d\/e\/([a-zA-Z0-9_-]+)\/viewform/,
    transform: (match) => ({
      provider: 'google_forms',
      iframeSrc: `https://docs.google.com/forms/d/e/${match[1]}/viewform?embedded=true`,
      iframeAspectRatio: '4/3',
      title: 'Google Form',
    }),
  },

  // ─── Google Maps (place or search) ───────────────────────────────────────────
  {
    name: 'google_maps',
    pattern: /^(?:https?:\/\/)?(?:www\.)?(?:maps\.google\.com|google\.com\/maps)\//,
    transform: (_match, url) => {
      const q = url.searchParams.get('q') ?? url.searchParams.get('query') ?? '';
      const encoded = encodeURIComponent(q);
      return {
        provider: 'google_maps',
        iframeSrc: `https://maps.google.com/maps?q=${encoded}&output=embed`,
        iframeAspectRatio: '16/9',
        title: 'Google Maps',
      };
    },
  },

  // ─── Loom ────────────────────────────────────────────────────────────────────
  {
    name: 'loom',
    pattern: /^(?:https?:\/\/)?(?:www\.)?loom\.com\/share\/([a-zA-Z0-9]+)/,
    transform: (match) => ({
      provider: 'loom',
      iframeSrc: `https://www.loom.com/embed/${match[1]}`,
      iframeAspectRatio: '16/9',
      title: 'Loom Video',
    }),
  },

  // ─── Figma (file / prototype / board) ────────────────────────────────────────
  {
    name: 'figma',
    pattern: /^(?:https?:\/\/)?(?:www\.)?figma\.com\/(file|proto|board)\/([a-zA-Z0-9]+)/,
    transform: (_match, url) => ({
      provider: 'figma',
      iframeSrc: `https://www.figma.com/embed?embed_host=linkdeck&url=${encodeURIComponent(url.href)}`,
      iframeAspectRatio: '16/9',
      title: 'Figma',
    }),
  },

  // ─── Substack (post preview) ──────────────────────────────────────────────────
  {
    name: 'substack',
    pattern: /^(?:https?:\/\/)?([a-zA-Z0-9-]+)\.substack\.com\/p\/([a-zA-Z0-9_-]+)/,
    transform: (_match, url) => ({
      provider: 'substack',
      iframeSrc: `${url.origin}${url.pathname}?utm_source=linkdeck&embed=true`,
      iframeAspectRatio: '4/3',
      title: 'Substack Post',
    }),
  },

  // ─── Spotify ─────────────────────────────────────────────────────────────────
  {
    name: 'spotify',
    pattern:
      /^(?:https?:\/\/)?open\.spotify\.com\/(track|album|playlist|episode|show|artist)\/([a-zA-Z0-9]+)/,
    transform: (match) => ({
      provider: 'spotify',
      iframeSrc: `https://open.spotify.com/embed/${match[1]}/${match[2]}?utm_source=generator`,
      iframeAspectRatio: match[1] === 'track' ? '0' : '1/1',
      iframeFixedHeight: match[1] === 'track' ? 152 : 352,
      title: `Spotify ${match[1]}`,
    }),
  },

  // ─── Apple Music ─────────────────────────────────────────────────────────────
  {
    name: 'apple_music',
    pattern:
      /^(?:https?:\/\/)?music\.apple\.com\/([a-z]{2})\/([a-z-]+)\/([^/]+)\/([0-9]+)/,
    transform: (match) => ({
      provider: 'apple_music',
      iframeSrc: `https://embed.music.apple.com/${match[1]}/${match[2]}/${encodeURIComponent(match[3])}/${match[4]}`,
      iframeAspectRatio: '1/1',
      iframeFixedHeight: 175,
      title: 'Apple Music',
    }),
  },

  // ─── SavvyCal ────────────────────────────────────────────────────────────────
  {
    name: 'savvycal',
    pattern: /^(?:https?:\/\/)?savvycal\.com\/([a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]*)?)/,
    transform: (match) => ({
      provider: 'savvycal',
      iframeSrc: `https://savvycal.com/${match[1]}?embed=1`,
      iframeAspectRatio: '4/3',
      title: 'Schedule via SavvyCal',
    }),
  },
];

/**
 * Attempts a zero-network static URL transform.
 * Returns `{ matched: false }` if no rule fires.
 */
export function staticTransformUrl(rawUrl: string): TransformResult {
  const trimmed = rawUrl.trim();
  let parsed: URL;
  try {
    parsed = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
  } catch {
    return { matched: false, provider: '', iframeSrc: '', iframeAspectRatio: '' };
  }

  for (const rule of TRANSFORM_RULES) {
    const match = trimmed.match(rule.pattern) ?? parsed.href.match(rule.pattern);
    if (match) {
      const result = rule.transform(match, parsed);
      return { matched: true, ...result };
    }
  }

  return { matched: false, provider: '', iframeSrc: '', iframeAspectRatio: '' };
}
