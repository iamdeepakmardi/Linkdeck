'use client';

import React from 'react';
import { Star, GitFork, Globe, MapPin, Building2, ExternalLink } from 'lucide-react';
import type { ResolvedLinkData } from '@/modules/integrations/resolver';

// ─── Helpers ─────────────────────────────────────────────────────────────────

function fmtNum(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return String(n);
}

function RelativeTime({ iso }: { iso: string }) {
  const date = new Date(iso);
  // Use the date's own valueOf so this is a pure transform of the prop
  const diffMs = date.valueOf() > 0 ? new Date().getTime() - date.getTime() : 0;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  let label = '';
  if (diffDays === 0) label = 'Today';
  else if (diffDays === 1) label = 'Yesterday';
  else if (diffDays < 30) label = `${diffDays}d ago`;
  else if (diffDays < 365) label = `${Math.floor(diffDays / 30)}mo ago`;
  else label = `${Math.floor(diffDays / 365)}y ago`;
  return <span title={date.toLocaleDateString()}>{label}</span>;
}

// ─── Language color dot ───────────────────────────────────────────────────────

const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  Rust: '#dea584',
  Go: '#00ADD8',
  Ruby: '#701516',
  Java: '#b07219',
  'C#': '#178600',
  'C++': '#f34b7d',
  PHP: '#4F5D95',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  Dart: '#00B4AB',
  Shell: '#89e051',
  HTML: '#e34c26',
  CSS: '#563d7c',
};

function LangDot({ lang }: { lang: string }) {
  const color = LANG_COLORS[lang] ?? '#8b949e';
  return (
    <span className="flex items-center gap-1 text-xs text-theme-text-muted">
      <span
        className="h-2.5 w-2.5 rounded-full shrink-0"
        style={{ backgroundColor: color }}
        aria-hidden="true"
      />
      {lang}
    </span>
  );
}

// ─── Props ───────────────────────────────────────────────────────────────────

interface GitHubPreviewCardProps {
  data: ResolvedLinkData;
  className?: string;
  isEditorPreview?: boolean;
}

// ─── Component ───────────────────────────────────────────────────────────────

export function GitHubPreviewCard({ data, className = '', isEditorPreview = false }: GitHubPreviewCardProps) {
  const { originalUrl, metadata } = data;
  const extra = metadata.extra ?? {};

  // Determine user vs repo card
  const isUser = !('stars' in extra) && 'followers' in extra;

  const cardContent = (
    <div
      className={[
        'group relative w-full overflow-hidden rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg',
        'transition-all duration-[140ms] ease-out',
        !isEditorPreview && 'hover:border-theme-text/30',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* Header bar */}
      <div className="flex items-start gap-3.5 px-4 pt-4 pb-3.5 border-b border-theme-border">
        {/* Avatar (user card) or GitHub mark (repo card) */}
        {metadata.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={metadata.image}
            alt={metadata.title ?? ''}
            className="h-10 w-10 rounded-full border border-theme-border object-cover shrink-0"
            loading="lazy"
          />
        ) : (
          <div className="h-10 w-10 rounded-full bg-theme-bg-subtle border border-theme-border flex items-center justify-center shrink-0">
            <svg viewBox="0 0 16 16" className="h-5 w-5 fill-theme-text-muted" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
            </svg>
          </div>
        )}

        <div className="flex flex-col min-w-0 flex-1">
          <span className="font-semibold text-sm text-theme-text truncate leading-snug">
            {metadata.title}
          </span>
          {metadata.description && (
            <span className="mt-0.5 text-sm text-theme-text-muted line-clamp-2 leading-relaxed">
              {metadata.description}
            </span>
          )}
        </div>

        {/* External link indicator */}
        <ExternalLink
          className="h-3.5 w-3.5 shrink-0 text-theme-text-muted/50 transition-colors duration-[140ms] group-hover:text-theme-text-muted mt-0.5"
          aria-hidden="true"
        />
      </div>

      {/* Stats row */}
      <div className="flex items-center gap-4 flex-wrap px-4 py-3">
        {/* Repo card */}
        {!isUser && (
          <>
            <span className="flex items-center gap-1.5 text-xs text-theme-text-muted">
              <Star className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              <strong className="font-semibold text-theme-text">{fmtNum(Number(extra.stars ?? 0))}</strong>
              <span>stars</span>
            </span>
            <span className="flex items-center gap-1.5 text-xs text-theme-text-muted">
              <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
              <strong className="font-semibold text-theme-text">{fmtNum(Number(extra.forks ?? 0))}</strong>
              <span>forks</span>
            </span>
            {extra.language && <LangDot lang={String(extra.language)} />}
            {extra.pushedAt && (
              <span className="text-xs text-theme-text-muted ml-auto">
                Updated <RelativeTime iso={String(extra.pushedAt)} />
              </span>
            )}
          </>
        )}

        {/* User card */}
        {isUser && (
          <>
            <span className="flex items-center gap-1.5 text-xs text-theme-text-muted">
              <strong className="font-semibold text-theme-text">{fmtNum(Number(extra.followers ?? 0))}</strong>
              <span>followers</span>
            </span>
            <span className="flex items-center gap-1.5 text-xs text-theme-text-muted">
              <strong className="font-semibold text-theme-text">{fmtNum(Number(extra.publicRepos ?? 0))}</strong>
              <span>repos</span>
            </span>
            {extra.location && (
              <span className="flex items-center gap-1 text-xs text-theme-text-muted">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {String(extra.location)}
              </span>
            )}
            {extra.company && (
              <span className="flex items-center gap-1 text-xs text-theme-text-muted">
                <Building2 className="h-3 w-3" aria-hidden="true" />
                {String(extra.company)}
              </span>
            )}
          </>
        )}
      </div>

      {/* Topics (repo only) */}
      {!isUser && Array.isArray(extra.topics) && extra.topics.length > 0 && (
        <div className="flex flex-wrap gap-1.5 px-4 pb-3.5">
          {(extra.topics as string[]).slice(0, 6).map((topic) => (
            <span
              key={topic}
              className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20"
            >
              {topic}
            </span>
          ))}
        </div>
      )}

      {/* Blog / homepage link (user card) */}
      {isUser && Boolean(extra.blog) && (
        <div className="px-4 pb-3.5">
          <span className="flex items-center gap-1 text-xs text-theme-text-muted">
            <Globe className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span className="truncate text-theme-accent">{String(extra.blog)}</span>
          </span>
        </div>
      )}
    </div>
  );

  if (isEditorPreview) {
    return <div className="w-full">{cardContent}</div>;
  }

  return (
    <a
      href={originalUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-accent focus-visible:ring-offset-2 rounded-[var(--radius,12px)]"
      aria-label={metadata.title ?? 'GitHub'}
    >
      {cardContent}
    </a>
  );
}
