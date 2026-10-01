/**
 * Domain registry for Linkdeck's Zero-Connector Integration Engine.
 * Maps 50+ known domains to Lucide icons, smart badges, and provider slugs.
 * Zero network calls — pure lookup table.
 */

export type BadgeVariant = 'payment' | 'tip' | 'schedule' | 'social' | 'developer' | 'neutral';

export interface DomainMeta {
  provider: string;
  label: string;
  icon: string; // Lucide icon name (used as dynamic import key)
  badge?: {
    text: string;
    variant: BadgeVariant;
  };
  color?: string; // Brand hex for icon tinting
}

/** Normalize to root domain (strips www. and subdomains) */
export function normalizeDomain(rawUrl: string): string {
  try {
    const url = new URL(rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`);
    const parts = url.hostname.split('.');
    // Return last two segments (e.g. "github.com") or full for unusual TLDs
    return parts.length >= 2 ? parts.slice(-2).join('.') : url.hostname;
  } catch {
    return rawUrl.toLowerCase();
  }
}

export const DOMAIN_REGISTRY: Record<string, DomainMeta> = {
  // ─── Payments ─────────────────────────────────────────────────────────────────
  'buy.stripe.com': {
    provider: 'stripe',
    label: 'Stripe',
    icon: 'CreditCard',
    badge: { text: 'Buy', variant: 'payment' },
    color: '#635BFF',
  },
  'stripe.com': {
    provider: 'stripe',
    label: 'Stripe',
    icon: 'CreditCard',
    badge: { text: 'Pay', variant: 'payment' },
    color: '#635BFF',
  },
  'gumroad.com': {
    provider: 'gumroad',
    label: 'Gumroad',
    icon: 'ShoppingBag',
    badge: { text: 'Buy', variant: 'payment' },
    color: '#FF90E8',
  },
  'lemonsqueezy.com': {
    provider: 'lemonsqueezy',
    label: 'Lemon Squeezy',
    icon: 'ShoppingCart',
    badge: { text: 'Buy', variant: 'payment' },
    color: '#FFC233',
  },
  'polar.sh': {
    provider: 'polar',
    label: 'Polar',
    icon: 'Zap',
    badge: { text: 'Buy', variant: 'payment' },
    color: '#5B7BF8',
  },
  'paddle.com': {
    provider: 'paddle',
    label: 'Paddle',
    icon: 'CreditCard',
    badge: { text: 'Buy', variant: 'payment' },
    color: '#2CCA8E',
  },
  'paypal.me': {
    provider: 'paypal',
    label: 'PayPal',
    icon: 'Wallet',
    badge: { text: 'Pay', variant: 'payment' },
    color: '#003087',
  },
  'paypal.com': {
    provider: 'paypal',
    label: 'PayPal',
    icon: 'Wallet',
    badge: { text: 'Pay', variant: 'payment' },
    color: '#003087',
  },
  'store.app': {
    provider: 'store',
    label: 'Store',
    icon: 'ShoppingBag',
    badge: { text: 'Buy', variant: 'payment' },
    color: '#000000',
  },

  // ─── Tips & Support ───────────────────────────────────────────────────────────
  'ko-fi.com': {
    provider: 'kofi',
    label: 'Ko-fi',
    icon: 'Coffee',
    badge: { text: 'Support', variant: 'tip' },
    color: '#FF5E5B',
  },
  'buymeacoffee.com': {
    provider: 'buymeacoffee',
    label: 'Buy Me a Coffee',
    icon: 'Coffee',
    badge: { text: 'Support', variant: 'tip' },
    color: '#FFDD00',
  },
  'patreon.com': {
    provider: 'patreon',
    label: 'Patreon',
    icon: 'Heart',
    badge: { text: 'Support', variant: 'tip' },
    color: '#FF424D',
  },
  'github.com/sponsors': {
    provider: 'github_sponsors',
    label: 'GitHub Sponsors',
    icon: 'HeartHandshake',
    badge: { text: 'Sponsor', variant: 'tip' },
    color: '#EA4AAA',
  },
  'opencollective.com': {
    provider: 'opencollective',
    label: 'Open Collective',
    icon: 'Users',
    badge: { text: 'Support', variant: 'tip' },
    color: '#7FADF2',
  },

  // ─── Scheduling ───────────────────────────────────────────────────────────────
  'cal.com': {
    provider: 'cal',
    label: 'Cal.com',
    icon: 'Calendar',
    badge: { text: 'Book', variant: 'schedule' },
    color: '#111827',
  },
  'calendly.com': {
    provider: 'calendly',
    label: 'Calendly',
    icon: 'CalendarCheck',
    badge: { text: 'Book', variant: 'schedule' },
    color: '#006BFF',
  },
  'savvycal.com': {
    provider: 'savvycal',
    label: 'SavvyCal',
    icon: 'CalendarPlus',
    badge: { text: 'Book', variant: 'schedule' },
    color: '#4338CA',
  },
  'doodle.com': {
    provider: 'doodle',
    label: 'Doodle',
    icon: 'CalendarRange',
    badge: { text: 'Schedule', variant: 'schedule' },
    color: '#FF6D6D',
  },

  // ─── Social / Creator ─────────────────────────────────────────────────────────
  'github.com': {
    provider: 'github',
    label: 'GitHub',
    icon: 'Github',
    badge: { text: 'GitHub', variant: 'developer' },
    color: '#24292F',
  },
  'x.com': {
    provider: 'x',
    label: 'X / Twitter',
    icon: 'Twitter',
    badge: { text: 'Follow', variant: 'social' },
    color: '#000000',
  },
  'twitter.com': {
    provider: 'x',
    label: 'X / Twitter',
    icon: 'Twitter',
    badge: { text: 'Follow', variant: 'social' },
    color: '#000000',
  },
  'linkedin.com': {
    provider: 'linkedin',
    label: 'LinkedIn',
    icon: 'Linkedin',
    badge: { text: 'Connect', variant: 'social' },
    color: '#0A66C2',
  },
  'bsky.app': {
    provider: 'bluesky',
    label: 'Bluesky',
    icon: 'Cloud',
    badge: { text: 'Follow', variant: 'social' },
    color: '#0085FF',
  },
  'youtube.com': {
    provider: 'youtube',
    label: 'YouTube',
    icon: 'Youtube',
    badge: { text: 'Watch', variant: 'social' },
    color: '#FF0000',
  },
  'youtu.be': {
    provider: 'youtube',
    label: 'YouTube',
    icon: 'Youtube',
    badge: { text: 'Watch', variant: 'social' },
    color: '#FF0000',
  },
  'instagram.com': {
    provider: 'instagram',
    label: 'Instagram',
    icon: 'Instagram',
    badge: { text: 'Follow', variant: 'social' },
    color: '#E1306C',
  },
  'tiktok.com': {
    provider: 'tiktok',
    label: 'TikTok',
    icon: 'Music2',
    badge: { text: 'Follow', variant: 'social' },
    color: '#010101',
  },
  'twitch.tv': {
    provider: 'twitch',
    label: 'Twitch',
    icon: 'Tv2',
    badge: { text: 'Watch', variant: 'social' },
    color: '#9146FF',
  },
  'substack.com': {
    provider: 'substack',
    label: 'Substack',
    icon: 'Mail',
    badge: { text: 'Subscribe', variant: 'social' },
    color: '#FF6719',
  },
  'medium.com': {
    provider: 'medium',
    label: 'Medium',
    icon: 'BookOpen',
    badge: { text: 'Read', variant: 'neutral' },
    color: '#000000',
  },
  'hashnode.dev': {
    provider: 'hashnode',
    label: 'Hashnode',
    icon: 'BookOpen',
    badge: { text: 'Read', variant: 'developer' },
    color: '#2962FF',
  },
  'dev.to': {
    provider: 'devto',
    label: 'Dev.to',
    icon: 'Code2',
    badge: { text: 'Read', variant: 'developer' },
    color: '#0A0A0A',
  },
  'dribbble.com': {
    provider: 'dribbble',
    label: 'Dribbble',
    icon: 'Figma',
    badge: { text: 'View', variant: 'social' },
    color: '#EA4C89',
  },
  'behance.net': {
    provider: 'behance',
    label: 'Behance',
    icon: 'Layers',
    badge: { text: 'View', variant: 'social' },
    color: '#1769FF',
  },
  'producthunt.com': {
    provider: 'producthunt',
    label: 'Product Hunt',
    icon: 'Rocket',
    badge: { text: 'Upvote', variant: 'neutral' },
    color: '#DA552F',
  },

  // ─── Music ────────────────────────────────────────────────────────────────────
  'open.spotify.com': {
    provider: 'spotify',
    label: 'Spotify',
    icon: 'Music',
    badge: { text: 'Listen', variant: 'neutral' },
    color: '#1DB954',
  },
  'soundcloud.com': {
    provider: 'soundcloud',
    label: 'SoundCloud',
    icon: 'Radio',
    badge: { text: 'Listen', variant: 'neutral' },
    color: '#FF5500',
  },
  'music.apple.com': {
    provider: 'apple_music',
    label: 'Apple Music',
    icon: 'Music2',
    badge: { text: 'Listen', variant: 'neutral' },
    color: '#FA243C',
  },

  // ─── Developer Tools ──────────────────────────────────────────────────────────
  'npmjs.com': {
    provider: 'npm',
    label: 'npm',
    icon: 'Package',
    badge: { text: 'npm', variant: 'developer' },
    color: '#CB3837',
  },
  'pypi.org': {
    provider: 'pypi',
    label: 'PyPI',
    icon: 'Package',
    badge: { text: 'pip', variant: 'developer' },
    color: '#3775A9',
  },
  'crates.io': {
    provider: 'crates',
    label: 'Crates.io',
    icon: 'Box',
    badge: { text: 'cargo', variant: 'developer' },
    color: '#CE422B',
  },
  'codepen.io': {
    provider: 'codepen',
    label: 'CodePen',
    icon: 'Code',
    badge: { text: 'View', variant: 'developer' },
    color: '#000000',
  },
  'codesandbox.io': {
    provider: 'codesandbox',
    label: 'CodeSandbox',
    icon: 'Terminal',
    badge: { text: 'Open', variant: 'developer' },
    color: '#151515',
  },
  'stackblitz.com': {
    provider: 'stackblitz',
    label: 'StackBlitz',
    icon: 'Zap',
    badge: { text: 'Open', variant: 'developer' },
    color: '#1374EF',
  },

  // ─── Video / Media ────────────────────────────────────────────────────────────
  'loom.com': {
    provider: 'loom',
    label: 'Loom',
    icon: 'Video',
    badge: { text: 'Watch', variant: 'neutral' },
    color: '#625DF5',
  },
  'vimeo.com': {
    provider: 'vimeo',
    label: 'Vimeo',
    icon: 'Film',
    badge: { text: 'Watch', variant: 'neutral' },
    color: '#1AB7EA',
  },

  // ─── Productivity ─────────────────────────────────────────────────────────────
  'notion.so': {
    provider: 'notion',
    label: 'Notion',
    icon: 'FileText',
    badge: { text: 'View', variant: 'neutral' },
    color: '#000000',
  },
  'figma.com': {
    provider: 'figma',
    label: 'Figma',
    icon: 'Figma',
    badge: { text: 'View', variant: 'neutral' },
    color: '#F24E1E',
  },
  'read.cv': {
    provider: 'readcv',
    label: 'Read.cv',
    icon: 'FileText',
    badge: { text: 'Portfolio', variant: 'neutral' },
    color: '#000000',
  },
};

/**
 * Looks up domain metadata for a given URL.
 * Returns `undefined` if no match is found.
 */
export function getDomainMeta(rawUrl: string): DomainMeta | undefined {
  const domain = normalizeDomain(rawUrl);
  // Direct match
  if (DOMAIN_REGISTRY[domain]) return DOMAIN_REGISTRY[domain];

  // Try stripping www.
  const withoutWww = domain.replace(/^www\./, '');
  if (DOMAIN_REGISTRY[withoutWww]) return DOMAIN_REGISTRY[withoutWww];

  // Try appending common subdomains (e.g. "open.spotify.com")
  try {
    const url = new URL(rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`);
    if (DOMAIN_REGISTRY[url.hostname]) return DOMAIN_REGISTRY[url.hostname];
    const h = url.hostname.replace(/^www\./, '');
    if (DOMAIN_REGISTRY[h]) return DOMAIN_REGISTRY[h];
  } catch {
    // ignore
  }

  return undefined;
}
