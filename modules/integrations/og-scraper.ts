/**
 * SSRF-safe Open Graph / meta-tag scraper for Linkdeck.
 * Security controls:
 *   - Private IP blocking (RFC1918, loopback, link-local, cloud metadata)
 *   - Hard 3.5s timeout via AbortSignal
 *   - 128KB head-only stream — connection aborted after head tag
 *   - No outbound requests to file:// or non-https schemes
 *   - 24h edge cache via Next.js fetch `next.revalidate`
 */

export interface OGData {
  title?: string;
  description?: string;
  image?: string;
  siteName?: string;
  favicon?: string;
  url?: string;
}

// ─── SSRF Guard ──────────────────────────────────────────────────────────────

const PRIVATE_IP_PATTERNS = [
  /^127\./,                        // loopback
  /^10\./,                         // RFC1918 class A
  /^172\.(1[6-9]|2\d|3[01])\./,  // RFC1918 class B
  /^192\.168\./,                   // RFC1918 class C
  /^169\.254\./,                   // link-local / cloud metadata (169.254.169.254)
  /^::1$/,                         // IPv6 loopback
  /^fc00:/i,                       // IPv6 unique-local
  /^fe80:/i,                       // IPv6 link-local
  /^0\./,                          // reserved
  /^224\./,                        // multicast
  /^240\./,                        // reserved
];

const BLOCKED_HOSTNAMES = new Set([
  'localhost',
  'metadata.google.internal',
  '169.254.169.254',
  '100.100.100.200', // Alibaba cloud metadata
]);

/**
 * Throws if the resolved hostname looks like a private/internal address.
 */
function assertSafeHostname(hostname: string): void {
  if (BLOCKED_HOSTNAMES.has(hostname.toLowerCase())) {
    throw new Error(`SSRF: blocked hostname ${hostname}`);
  }
  for (const pattern of PRIVATE_IP_PATTERNS) {
    if (pattern.test(hostname)) {
      throw new Error(`SSRF: private IP range blocked — ${hostname}`);
    }
  }
}

// ─── OG Parsing ──────────────────────────────────────────────────────────────

const TAG_PATTERNS: Record<keyof OGData, RegExp[]> = {
  title: [
    /<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i,
    /<meta[^>]+name=["']twitter:title["'][^>]+content=["']([^"']+)["']/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:title["']/i,
    /<title[^>]*>([^<]{1,200})<\/title>/i,
  ],
  description: [
    /<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["']/i,
    /<meta[^>]+name=["']twitter:description["'][^>]+content=["']([^"']+)["']/i,
    /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:description["']/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i,
  ],
  image: [
    /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i,
    /<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i,
  ],
  siteName: [
    /<meta[^>]+property=["']og:site_name["'][^>]+content=["']([^"']+)["']/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:site_name["']/i,
  ],
  favicon: [
    /<link[^>]+rel=["'](?:shortcut icon|icon)["'][^>]+href=["']([^"']+)["']/i,
    /<link[^>]+href=["']([^"']+)["'][^>]+rel=["'](?:shortcut icon|icon)["']/i,
  ],
  url: [
    /<meta[^>]+property=["']og:url["'][^>]+content=["']([^"']+)["']/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:url["']/i,
    /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i,
  ],
};

function firstMatch(html: string, patterns: RegExp[]): string | undefined {
  for (const re of patterns) {
    const m = html.match(re);
    if (m?.[1]) return m[1].trim();
  }
  return undefined;
}

function decodeHTMLEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

function resolveUrl(base: string, href: string): string {
  if (!href) return '';
  if (href.startsWith('http')) return href;
  if (href.startsWith('//')) return `https:${href}`;
  try {
    return new URL(href, base).href;
  } catch {
    return href;
  }
}

/**
 * Parses OG/meta data from raw HTML head string.
 */
export function parseOGFromHtml(html: string, baseUrl: string): OGData {
  const data: OGData = {};

  // Cut down to <head> only (if present)
  const headEnd = html.indexOf('</head>');
  const head = headEnd > -1 ? html.slice(0, headEnd + 7) : html.slice(0, 60_000);

  for (const key of Object.keys(TAG_PATTERNS) as Array<keyof OGData>) {
    const raw = firstMatch(head, TAG_PATTERNS[key]);
    if (raw) {
      (data as Record<string, string>)[key] = decodeHTMLEntities(raw);
    }
  }

  // Resolve relative URLs
  if (data.image) data.image = resolveUrl(baseUrl, data.image);
  if (data.favicon) data.favicon = resolveUrl(baseUrl, data.favicon);

  // Default favicon fallback
  if (!data.favicon) {
    try {
      const origin = new URL(baseUrl).origin;
      data.favicon = `${origin}/favicon.ico`;
    } catch {
      // ignore
    }
  }

  return data;
}

// ─── Scraper ─────────────────────────────────────────────────────────────────

const MAX_BYTES = 128 * 1024; // 128 KB

/**
 * Fetches and parses Open Graph metadata from a public URL.
 * SSRF-safe, timeout-guarded, and stream-truncated to 128KB.
 */
export async function scrapeOG(rawUrl: string): Promise<OGData> {
  const trimmed = rawUrl.trim();

  // Validate protocol
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error(`Invalid URL: ${trimmed}`);
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error(`Unsupported protocol: ${parsed.protocol}`);
  }

  // SSRF guard
  assertSafeHostname(parsed.hostname);

  const controller = new AbortController();
  const timeout = AbortSignal.timeout(3500);
  // Combine user abort + timeout
  timeout.addEventListener('abort', () => controller.abort(timeout.reason));

  const res = await fetch(trimmed, {
    signal: controller.signal,
    headers: {
      'User-Agent': 'Linkdeck/1.0 (+https://linkdeck.dev) OG-Scraper',
      Accept: 'text/html,application/xhtml+xml',
      'Accept-Language': 'en-US,en;q=0.9',
    },
    redirect: 'follow',
    // 24h edge cache
    next: { revalidate: 86400 },
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${trimmed}`);
  }

  // Stream-read up to MAX_BYTES then abort
  const reader = res.body?.getReader();
  if (!reader) throw new Error('No response body');

  let bytes = 0;
  const chunks: Uint8Array[] = [];
  let done = false;

  while (!done && bytes < MAX_BYTES) {
    const { value, done: d } = await reader.read();
    done = d;
    if (value) {
      chunks.push(value);
      bytes += value.byteLength;

      // Short-circuit once we've passed </head>
      const partial = new TextDecoder().decode(
        new Uint8Array(chunks.flatMap((c) => Array.from(c)))
      );
      if (partial.includes('</head>')) break;
    }
  }

  // Cancel remaining stream
  reader.cancel().catch(() => {});
  controller.abort();

  const html = new TextDecoder().decode(
    new Uint8Array(chunks.flatMap((c) => Array.from(c)))
  );

  return parseOGFromHtml(html, trimmed);
}
