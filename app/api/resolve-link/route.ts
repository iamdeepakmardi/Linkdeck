/**
 * POST /api/resolve-link
 * Resolves any URL through the Zero-Connector Integration Engine.
 *
 * Request body: { url: string }
 * Response:     ResolvedLinkData
 *
 * Caching:
 *   - OG + oEmbed results: 24h edge cache (s-maxage=86400, stale-while-revalidate=604800)
 *   - Public API results (GitHub, npm, etc.): 1h (s-maxage=3600)
 *   - Static transforms: no cache needed (instant)
 */

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { resolveLink } from '@/modules/integrations/resolver';

const requestSchema = z.object({
  url: z
    .string()
    .trim()
    .min(1, 'URL is required')
    .max(2048, 'URL too long')
    .refine(
      (u) => {
        try {
          const parsed = new URL(u.startsWith('http') ? u : `https://${u}`);
          return ['https:', 'http:'].includes(parsed.protocol);
        } catch {
          return false;
        }
      },
      { message: 'Must be a valid http/https URL' }
    ),
});

const STATIC_PROVIDERS = new Set([
  'cal', 'calendly', 'tally', 'typeform', 'google_forms',
  'google_maps', 'loom', 'figma', 'substack', 'spotify',
  'apple_music', 'savvycal',
]);

const PUBLIC_API_PROVIDERS = new Set([
  'github', 'npm', 'pypi', 'bluesky', 'devto', 'rss',
]);

function getCacheHeaders(provider: string): Record<string, string> {
  if (STATIC_PROVIDERS.has(provider)) {
    // Static transforms — no server caching needed (but still allow CDN)
    return {
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    };
  }
  if (PUBLIC_API_PROVIDERS.has(provider)) {
    // Public APIs with rate limits — cache 1h
    return {
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    };
  }
  // oEmbed + OG fallback — cache 24h
  return {
    'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
  };
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON body' },
      { status: 400 }
    );
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const { url } = parsed.data;

  try {
    const result = await resolveLink(url);
    const headers = getCacheHeaders(result.provider);

    return NextResponse.json(result, {
      status: 200,
      headers,
    });
  } catch (err) {
    console.error('[resolve-link] Unexpected error:', err);
    return NextResponse.json(
      { error: 'Resolution failed' },
      { status: 500 }
    );
  }
}

// Only POST is supported
export const dynamic = 'force-dynamic';
