/**
 * Barrel export for Linkdeck's Zero-Connector Integration Engine.
 */
export { resolveLink } from './resolver';
export type { ResolvedLinkData, ResolvedLinkType } from './resolver';
export { staticTransformUrl } from './url-transform';
export type { TransformResult } from './url-transform';
export { getDomainMeta, normalizeDomain, DOMAIN_REGISTRY } from './domain-registry';
export type { DomainMeta, BadgeVariant } from './domain-registry';
export { resolveOEmbed, matchesOEmbed } from './oembed';
export type { OEmbedResult, OEmbedResponse } from './oembed';
export { scrapeOG, parseOGFromHtml } from './og-scraper';
export type { OGData } from './og-scraper';
export {
  fetchGitHubUser,
  fetchGitHubRepo,
  fetchNpmPackage,
  fetchPyPIPackage,
  fetchBlueskyProfile,
  fetchDevToArticles,
  fetchRSSFeed,
  parseGitHubUrl,
  parseNpmUrl,
  parsePyPIUrl,
  parseBskyUrl,
  parseDevToUrl,
} from './public-apis';
