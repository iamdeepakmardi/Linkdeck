'use client';

import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import type { ResolvedLinkData } from '@/modules/integrations/resolver';

// ─── Helpers ─────────────────────────────────────────────────────────────────

function truncate(str: string, max: number): string {
  if (str.length <= max) return str;
  return str.slice(0, max).trimEnd() + '…';
}

function getDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

// ─── Image with fallback ──────────────────────────────────────────────────────

function CardImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full aspect-[1.91/1] bg-theme-bg-subtle flex items-center justify-center">
        <ExternalLink className="h-8 w-8 text-theme-border" aria-hidden="true" />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className="w-full aspect-[1.91/1] object-cover transition-transform duration-[140ms] ease-out group-hover:scale-[1.02]"
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

// ─── Props ───────────────────────────────────────────────────────────────────

interface OpenGraphCardProps {
  data: ResolvedLinkData;
  className?: string;
  isEditorPreview?: boolean;
}

// ─── Component ───────────────────────────────────────────────────────────────

export function OpenGraphCard({ data, className = '', isEditorPreview = false }: OpenGraphCardProps) {
  const { originalUrl, metadata } = data;
  const domain = getDomain(originalUrl);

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
      {/* Thumbnail */}
      {metadata.image && (
        <div className="w-full overflow-hidden border-b border-theme-border bg-theme-bg-subtle">
          <CardImage src={metadata.image} alt={metadata.title ?? domain} />
        </div>
      )}

      {/* Card body */}
      <div className="flex flex-col gap-1.5 px-4 py-3.5">
        {/* Domain pill */}
        <div className="flex items-center gap-1.5">
          {metadata.favicon && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={metadata.favicon}
              alt=""
              className="h-3.5 w-3.5 rounded-sm object-contain"
              aria-hidden="true"
              loading="lazy"
              onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
            />
          )}
          <span className="text-[11px] font-medium uppercase tracking-wider text-theme-text-muted">
            {metadata.siteName ?? domain}
          </span>
        </div>

        {/* Title */}
        {metadata.title && (
          <p className="font-semibold text-base leading-snug text-theme-text line-clamp-2">
            {truncate(metadata.title, 120)}
          </p>
        )}

        {/* Description */}
        {metadata.description && (
          <p className="text-sm text-theme-text-muted leading-relaxed line-clamp-2">
            {truncate(metadata.description, 200)}
          </p>
        )}
      </div>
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
      aria-label={metadata.title ?? domain}
    >
      {cardContent}
    </a>
  );
}
