/**
 * Public API parsers for Linkdeck's Zero-Connector Integration Engine.
 * All endpoints used here are public (no OAuth, no API keys required).
 * Rate limits:
 *   - GitHub unauthenticated: 60 req/hr — cache 1 hour
 *   - npm registry: generous public limit — cache 1 hour
 *   - PyPI: generous public limit — cache 1 hour
 *   - RSS feeds: varies — cache 1 hour
 *   - Bluesky public API: generous — cache 30 min
 *   - Dev.to: generous public limit — cache 1 hour
 */

// ─── Types ───────────────────────────────────────────────────────────────────

export interface GitHubUserData {
  login: string;
  name?: string;
  bio?: string;
  avatar_url: string;
  html_url: string;
  followers: number;
  following: number;
  public_repos: number;
  location?: string;
  blog?: string;
  company?: string;
}

export interface GitHubRepoData {
  name: string;
  full_name: string;
  description?: string;
  html_url: string;
  homepage?: string;
  stargazers_count: number;
  forks_count: number;
  language?: string;
  topics: string[];
  license?: { spdx_id: string };
  pushed_at: string;
}

export interface NpmPackageData {
  name: string;
  version: string;
  description?: string;
  license?: string;
  homepage?: string;
  repository?: string;
  weeklyDownloads?: number;
}

export interface PyPIPackageData {
  name: string;
  version: string;
  summary?: string;
  license?: string;
  home_page?: string;
  author?: string;
}

export interface RSSArticle {
  title: string;
  link: string;
  pubDate?: string;
  description?: string;
}

export interface RSSFeedData {
  feedTitle?: string;
  feedDescription?: string;
  feedImage?: string;
  articles: RSSArticle[];
}

export interface BlueskyProfileData {
  handle: string;
  displayName?: string;
  description?: string;
  avatar?: string;
  followersCount: number;
  followsCount: number;
  postsCount: number;
}

export interface DevToArticleData {
  title: string;
  url: string;
  published_at: string;
  description?: string;
  positive_reactions_count: number;
  cover_image?: string;
  tag_list: string[];
}

// ─── Fetch helper ────────────────────────────────────────────────────────────

async function publicFetch<T>(
  url: string,
  revalidate: number,
  extraHeaders?: Record<string, string>
): Promise<T> {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(3500),
    headers: {
      'User-Agent': 'Linkdeck/1.0 (+https://linkdeck.dev)',
      Accept: 'application/json',
      ...extraHeaders,
    },
    next: { revalidate },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
  return res.json() as Promise<T>;
}

// ─── GitHub ──────────────────────────────────────────────────────────────────

/** Detects if a URL is a GitHub user profile (not a repo). */
export function parseGitHubUrl(rawUrl: string): {
  type: 'user' | 'repo' | null;
  owner?: string;
  repo?: string;
} {
  try {
    const url = new URL(rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`);
    if (!url.hostname.includes('github.com')) return { type: null };

    const parts = url.pathname.replace(/^\//, '').split('/').filter(Boolean);
    if (parts.length === 0) return { type: null };
    if (parts.length === 1) return { type: 'user', owner: parts[0] };
    if (parts.length >= 2 && !['sponsors', 'orgs', 'settings'].includes(parts[1])) {
      return { type: 'repo', owner: parts[0], repo: parts[1] };
    }
    return { type: 'user', owner: parts[0] };
  } catch {
    return { type: null };
  }
}

export async function fetchGitHubUser(username: string): Promise<GitHubUserData> {
  return publicFetch<GitHubUserData>(
    `https://api.github.com/users/${encodeURIComponent(username)}`,
    3600 // 1 hour
  );
}

export async function fetchGitHubRepo(owner: string, repo: string): Promise<GitHubRepoData> {
  return publicFetch<GitHubRepoData>(
    `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
    3600
  );
}

// ─── npm ─────────────────────────────────────────────────────────────────────

/** Detects npm package URL and returns package name. */
export function parseNpmUrl(rawUrl: string): string | null {
  try {
    const url = new URL(rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`);
    if (!url.hostname.includes('npmjs.com')) return null;
    // /package/react or /package/@scope/name
    const match = url.pathname.match(/^\/package\/(.+)/);
    return match?.[1] ?? null;
  } catch {
    return null;
  }
}

export async function fetchNpmPackage(pkg: string): Promise<NpmPackageData> {
  interface RawNpm {
    name: string;
    'dist-tags': { latest?: string };
    versions: Record<string, { description?: string; license?: string; homepage?: string; repository?: { url?: string } }>;
  }
  const data = await publicFetch<RawNpm>(
    `https://registry.npmjs.org/${encodeURIComponent(pkg)}`,
    3600
  );
  const latest = data['dist-tags']?.latest ?? '';
  const meta = data.versions?.[latest] ?? {};
  return {
    name: data.name,
    version: latest,
    description: meta.description,
    license: meta.license,
    homepage: meta.homepage,
    repository: meta.repository?.url,
  };
}

// ─── PyPI ─────────────────────────────────────────────────────────────────────

export function parsePyPIUrl(rawUrl: string): string | null {
  try {
    const url = new URL(rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`);
    if (!url.hostname.includes('pypi.org')) return null;
    const match = url.pathname.match(/^\/project\/([^/]+)/);
    return match?.[1] ?? null;
  } catch {
    return null;
  }
}

export async function fetchPyPIPackage(pkg: string): Promise<PyPIPackageData> {
  interface RawPyPI { info: { name: string; version: string; summary: string; license: string; home_page: string; author: string } }
  const data = await publicFetch<RawPyPI>(
    `https://pypi.org/pypi/${encodeURIComponent(pkg)}/json`,
    3600
  );
  return {
    name: data.info.name,
    version: data.info.version,
    summary: data.info.summary,
    license: data.info.license,
    home_page: data.info.home_page,
    author: data.info.author,
  };
}

// ─── Bluesky (AT Protocol public API) ─────────────────────────────────────────

export function parseBskyUrl(rawUrl: string): string | null {
  try {
    const url = new URL(rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`);
    if (!url.hostname.includes('bsky.app')) return null;
    const match = url.pathname.match(/^\/profile\/([^/]+)/);
    return match?.[1] ?? null;
  } catch {
    return null;
  }
}

export async function fetchBlueskyProfile(handle: string): Promise<BlueskyProfileData> {
  interface RawBsky { did: string; handle: string; displayName?: string; description?: string; avatar?: string; followersCount: number; followsCount: number; postsCount: number }
  const data = await publicFetch<RawBsky>(
    `https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=${encodeURIComponent(handle)}`,
    1800 // 30 min
  );
  return {
    handle: data.handle,
    displayName: data.displayName,
    description: data.description,
    avatar: data.avatar,
    followersCount: data.followersCount,
    followsCount: data.followsCount,
    postsCount: data.postsCount,
  };
}

// ─── Dev.to ───────────────────────────────────────────────────────────────────

export function parseDevToUrl(rawUrl: string): string | null {
  try {
    const url = new URL(rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`);
    if (!url.hostname.includes('dev.to')) return null;
    const match = url.pathname.match(/^\/@?([^/]+)\/?$/);
    return match?.[1] ?? null;
  } catch {
    return null;
  }
}

export async function fetchDevToArticles(username: string): Promise<DevToArticleData[]> {
  const data = await publicFetch<DevToArticleData[]>(
    `https://dev.to/api/articles?username=${encodeURIComponent(username)}&per_page=5`,
    3600
  );
  return data.slice(0, 5);
}

// ─── RSS / Atom Feed Parser ───────────────────────────────────────────────────

function extractText(xml: string, tag: string): string | undefined {
  // Handles both <tag>content</tag> and <tag><![CDATA[content]]></tag>
  const re = new RegExp(`<${tag}[^>]*>(?:<!\\[CDATA\\[([\\s\\S]*?)\\]\\]>|([\\s\\S]*?))<\\/${tag}>`, 'i');
  const m = xml.match(re);
  return (m?.[1] ?? m?.[2])?.trim();
}

function extractAttr(xml: string, tag: string, attr: string): string | undefined {
  const re = new RegExp(`<${tag}[^>]+${attr}=["']([^"']+)["']`, 'i');
  return xml.match(re)?.[1];
}

export async function fetchRSSFeed(feedUrl: string): Promise<RSSFeedData> {
  const res = await fetch(feedUrl, {
    signal: AbortSignal.timeout(3500),
    headers: {
      'User-Agent': 'Linkdeck/1.0 RSS-Parser',
      Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml',
    },
    next: { revalidate: 3600 },
  });

  if (!res.ok) throw new Error(`HTTP ${res.status} for RSS feed ${feedUrl}`);

  const xml = await res.text();

  // Try RSS 2.0
  const isAtom = xml.includes('<feed') && xml.includes('xmlns="http://www.w3.org/2005/Atom"');

  const articles: RSSArticle[] = [];

  if (isAtom) {
    // Atom feed
    const entryRegex = /<entry[^>]*>([\s\S]*?)<\/entry>/gi;
    let entryMatch: RegExpExecArray | null;
    while ((entryMatch = entryRegex.exec(xml)) !== null && articles.length < 3) {
      const entry = entryMatch[1];
      const title = extractText(entry, 'title') ?? '';
      const link =
        extractAttr(entry, 'link', 'href') ??
        extractText(entry, 'link') ??
        '';
      const pubDate = extractText(entry, 'updated') ?? extractText(entry, 'published');
      const description = extractText(entry, 'summary') ?? extractText(entry, 'content');
      if (title) articles.push({ title, link, pubDate, description });
    }
    return {
      feedTitle: extractText(xml, 'title'),
      feedDescription: extractText(xml, 'subtitle'),
      articles,
    };
  }

  // RSS 2.0
  const itemRegex = /<item[^>]*>([\s\S]*?)<\/item>/gi;
  let itemMatch: RegExpExecArray | null;
  while ((itemMatch = itemRegex.exec(xml)) !== null && articles.length < 3) {
    const item = itemMatch[1];
    const title = extractText(item, 'title') ?? '';
    const link = extractText(item, 'link') ?? '';
    const pubDate = extractText(item, 'pubDate');
    const description = extractText(item, 'description');
    if (title) articles.push({ title, link, pubDate, description });
  }

  const imageUrl =
    extractText(xml.match(/<channel[^>]*>([\s\S]*?)<\/channel>/i)?.[1] ?? '', 'url') ??
    extractAttr(xml, 'image', 'url');

  return {
    feedTitle: extractText(xml, 'title'),
    feedDescription: extractText(xml, 'description'),
    feedImage: imageUrl,
    articles,
  };
}
