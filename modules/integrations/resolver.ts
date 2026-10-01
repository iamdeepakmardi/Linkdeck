/**
 * Unified link resolver for Linkdeck's Zero-Connector Integration Engine.
 * Implements the 5-tier priority waterfall:
 *   1. Static URL Transform (0ms, no network)
 *   2. oEmbed Registry
 *   3. Public No-Auth APIs (GitHub, npm, PyPI, Bluesky, Dev.to, RSS)
 *   4. Domain & Intent Recognition (Smart Badge)
 *   5. Universal Open Graph Fallback
 */

import { staticTransformUrl } from './url-transform';
import { resolveOEmbed } from './oembed';
import { getDomainMeta } from './domain-registry';
import { scrapeOG } from './og-scraper';
import {
  parseGitHubUrl,
  fetchGitHubUser,
  fetchGitHubRepo,
  parseNpmUrl,
  fetchNpmPackage,
  parsePyPIUrl,
  fetchPyPIPackage,
  parseBskyUrl,
  fetchBlueskyProfile,
  parseDevToUrl,
  fetchDevToArticles,
  fetchRSSFeed,
} from './public-apis';

// ─── Types ───────────────────────────────────────────────────────────────────

export type ResolvedLinkType =
  | 'embed_iframe'   // Tier 1 & 2: Calendar/form/media iframe embed
  | 'public_card'    // Tier 3: Rich developer/creator profile or RSS card
  | 'smart_link'     // Tier 4: Button with domain-specific icon + badge
  | 'og_preview';    // Tier 5: Universal OG rich-link card

export interface ResolvedLinkData {
  originalUrl: string;
  type: ResolvedLinkType;
  provider: string;
  metadata: {
    title?: string;
    description?: string;
    image?: string;
    siteName?: string;
    favicon?: string;
    icon?: string;
    badge?: { text: string; variant: 'payment' | 'tip' | 'schedule' | 'social' | 'developer' | 'neutral' };
    iframeSrc?: string;
    iframeAspectRatio?: string;
    iframeFixedHeight?: number;
    url?: string;
    extra?: Record<string, unknown>;
  };
}

// ─── RSS feed URL detection ───────────────────────────────────────────────────

const RSS_PATTERNS = [
  /^(?:https?:\/\/)?[a-zA-Z0-9-]+\.substack\.com\/feed\/?$/,
  /^(?:https?:\/\/)?[a-zA-Z0-9-]+\.ghost\.io\/rss\/?$/,
  /\/feed\/?(\?.*)?$/,
  /\/rss\/?(\?.*)?$/,
  /\/atom\/?(\?.*)?$/,
  /\.xml(\?.*)?$/,
];

function looksLikeRSSFeed(url: string): boolean {
  return RSS_PATTERNS.some((re) => re.test(url));
}

// ─── Resolver ────────────────────────────────────────────────────────────────

/**
 * Resolves any URL through the 5-tier waterfall.
 * Never throws — returns an og_preview fallback on any error.
 */
export async function resolveLink(rawUrl: string): Promise<ResolvedLinkData> {
  const trimmed = rawUrl.trim();

  // ─── Tier 1: Static URL Transform ────────────────────────────────────────
  try {
    const staticResult = staticTransformUrl(trimmed);
    if (staticResult.matched) {
      return {
        originalUrl: trimmed,
        type: 'embed_iframe',
        provider: staticResult.provider,
        metadata: {
          title: staticResult.title,
          iframeSrc: staticResult.iframeSrc,
          iframeAspectRatio: staticResult.iframeAspectRatio,
          iframeFixedHeight: staticResult.iframeFixedHeight,
        },
      };
    }
  } catch {
    // continue
  }

  // ─── Tier 2: oEmbed ───────────────────────────────────────────────────────
  try {
    const oembed = await resolveOEmbed(trimmed);
    if (oembed.matched) {
      return {
        originalUrl: trimmed,
        type: 'embed_iframe',
        provider: oembed.provider,
        metadata: {
          title: oembed.data?.title,
          image: oembed.data?.thumbnail_url,
          siteName: oembed.data?.provider_name,
          iframeSrc: oembed.iframeSrc,
          iframeAspectRatio: oembed.iframeAspectRatio,
        },
      };
    }
  } catch {
    // continue
  }

  // ─── Tier 3: Public No-Auth APIs ─────────────────────────────────────────

  // 3a. GitHub
  try {
    const gh = parseGitHubUrl(trimmed);
    if (gh.type === 'user' && gh.owner) {
      const user = await fetchGitHubUser(gh.owner);
      return {
        originalUrl: trimmed,
        type: 'public_card',
        provider: 'github',
        metadata: {
          title: user.name ?? user.login,
          description: user.bio ?? undefined,
          image: user.avatar_url,
          siteName: 'GitHub',
          icon: 'Github',
          extra: {
            followers: user.followers,
            publicRepos: user.public_repos,
            location: user.location,
            blog: user.blog,
          },
        },
      };
    }
    if (gh.type === 'repo' && gh.owner && gh.repo) {
      const repo = await fetchGitHubRepo(gh.owner, gh.repo);
      return {
        originalUrl: trimmed,
        type: 'public_card',
        provider: 'github',
        metadata: {
          title: repo.full_name,
          description: repo.description ?? undefined,
          siteName: 'GitHub',
          icon: 'Github',
          extra: {
            stars: repo.stargazers_count,
            forks: repo.forks_count,
            language: repo.language,
            topics: repo.topics,
            license: repo.license?.spdx_id,
            pushedAt: repo.pushed_at,
            homepage: repo.homepage,
          },
        },
      };
    }
  } catch {
    // continue
  }

  // 3b. npm
  try {
    const pkgName = parseNpmUrl(trimmed);
    if (pkgName) {
      const pkg = await fetchNpmPackage(pkgName);
      return {
        originalUrl: trimmed,
        type: 'public_card',
        provider: 'npm',
        metadata: {
          title: pkg.name,
          description: pkg.description,
          siteName: 'npm',
          icon: 'Package',
          badge: { text: 'npm', variant: 'developer' },
          extra: {
            version: pkg.version,
            license: pkg.license,
            homepage: pkg.homepage,
          },
        },
      };
    }
  } catch {
    // continue
  }

  // 3c. PyPI
  try {
    const pyPkg = parsePyPIUrl(trimmed);
    if (pyPkg) {
      const pkg = await fetchPyPIPackage(pyPkg);
      return {
        originalUrl: trimmed,
        type: 'public_card',
        provider: 'pypi',
        metadata: {
          title: pkg.name,
          description: pkg.summary,
          siteName: 'PyPI',
          icon: 'Package',
          badge: { text: 'pip', variant: 'developer' },
          extra: {
            version: pkg.version,
            license: pkg.license,
            author: pkg.author,
          },
        },
      };
    }
  } catch {
    // continue
  }

  // 3d. Bluesky
  try {
    const bskyHandle = parseBskyUrl(trimmed);
    if (bskyHandle) {
      const profile = await fetchBlueskyProfile(bskyHandle);
      return {
        originalUrl: trimmed,
        type: 'public_card',
        provider: 'bluesky',
        metadata: {
          title: profile.displayName ?? profile.handle,
          description: profile.description,
          image: profile.avatar,
          siteName: 'Bluesky',
          icon: 'Cloud',
          badge: { text: 'Follow', variant: 'social' },
          extra: {
            followers: profile.followersCount,
            following: profile.followsCount,
            posts: profile.postsCount,
            handle: profile.handle,
          },
        },
      };
    }
  } catch {
    // continue
  }

  // 3e. Dev.to
  try {
    const devUser = parseDevToUrl(trimmed);
    if (devUser) {
      const articles = await fetchDevToArticles(devUser);
      const first = articles[0];
      return {
        originalUrl: trimmed,
        type: 'public_card',
        provider: 'devto',
        metadata: {
          title: `@${devUser} on Dev.to`,
          description: first ? first.description ?? first.title : undefined,
          image: first?.cover_image,
          siteName: 'Dev.to',
          icon: 'Code2',
          badge: { text: 'Read', variant: 'developer' },
          extra: {
            articles: articles.map((a) => ({
              title: a.title,
              url: a.url,
              date: a.published_at,
              reactions: a.positive_reactions_count,
              tags: a.tag_list,
            })),
          },
        },
      };
    }
  } catch {
    // continue
  }

  // 3f. RSS/Atom feeds
  try {
    if (looksLikeRSSFeed(trimmed)) {
      const feed = await fetchRSSFeed(trimmed);
      const first = feed.articles[0];
      return {
        originalUrl: trimmed,
        type: 'public_card',
        provider: 'rss',
        metadata: {
          title: feed.feedTitle,
          description: feed.feedDescription ?? first?.title,
          image: feed.feedImage,
          siteName: 'RSS Feed',
          icon: 'Rss',
          extra: {
            articles: feed.articles,
          },
        },
      };
    }
  } catch {
    // continue
  }

  // ─── Tier 4: Domain & Intent Recognition ─────────────────────────────────
  const domainMeta = getDomainMeta(trimmed);
  if (domainMeta) {
    // Still try to enrich with OG in the background for title/image
    let ogData: Awaited<ReturnType<typeof scrapeOG>> | null = null;
    try {
      ogData = await scrapeOG(trimmed);
    } catch {
      // best-effort
    }

    return {
      originalUrl: trimmed,
      type: 'smart_link',
      provider: domainMeta.provider,
      metadata: {
        title: ogData?.title ?? domainMeta.label,
        description: ogData?.description,
        image: ogData?.image,
        siteName: ogData?.siteName ?? domainMeta.label,
        favicon: ogData?.favicon,
        icon: domainMeta.icon,
        badge: domainMeta.badge,
      },
    };
  }

  // ─── Tier 5: Universal Open Graph Fallback ────────────────────────────────
  try {
    const og = await scrapeOG(trimmed);
    return {
      originalUrl: trimmed,
      type: 'og_preview',
      provider: 'generic',
      metadata: {
        title: og.title,
        description: og.description,
        image: og.image,
        siteName: og.siteName,
        favicon: og.favicon,
        url: og.url,
      },
    };
  } catch {
    // Final fallback — return minimal data
    let hostname = trimmed;
    try {
      hostname = new URL(trimmed).hostname;
    } catch {
      // ignore
    }
    return {
      originalUrl: trimmed,
      type: 'og_preview',
      provider: 'generic',
      metadata: {
        title: hostname,
        favicon: `https://${hostname}/favicon.ico`,
      },
    };
  }
}
