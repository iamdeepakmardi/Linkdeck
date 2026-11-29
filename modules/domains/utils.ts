/**
 * Pure domain normalization & host routing helpers for custom domains.
 */

const PRIMARY_HOST_PATTERNS = [
  /^localhost(:\d+)?$/i,
  /^127\.0\.0\.1(:\d+)?$/i,
  /^linkdeck\.dev$/i,
  /^www\.linkdeck\.dev$/i,
  /^linkdeck\.app$/i,
  /^www\.linkdeck\.app$/i,
  /\.workers\.dev$/i,
  /\.pages\.dev$/i,
];

export function normalizeCustomDomain(rawDomain: string): string | null {
  const cleaned = rawDomain
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "")
    .replace(/:\d+$/, "")
    .replace(/^www\./, "");

  if (!cleaned || cleaned.length > 253) return null;
  if (!/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(cleaned)) {
    return null;
  }
  return cleaned;
}

export function isPrimaryAppHost(hostHeader: string | null | undefined, appUrl?: string): boolean {
  if (!hostHeader) return true;
  const host = hostHeader.split(":")[0].toLowerCase();

  if (appUrl) {
    try {
      const appHost = new URL(appUrl).hostname.toLowerCase();
      if (host === appHost || host === `www.${appHost}`) return true;
    } catch {
      // ignore
    }
  }

  return PRIMARY_HOST_PATTERNS.some((re) => re.test(host));
}
