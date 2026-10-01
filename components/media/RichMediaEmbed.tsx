'use client';

import React, { useState } from 'react';
import type { ResolvedLinkData } from '@/modules/integrations/resolver';

// ─── Skeleton ────────────────────────────────────────────────────────────────

function IframeSkeleton({ aspectRatio, fixedHeight }: { aspectRatio?: string; fixedHeight?: number }) {
  const style: React.CSSProperties = fixedHeight
    ? { height: fixedHeight }
    : {};

  return (
    <div
      className="w-full rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg-subtle overflow-hidden animate-pulse"
      style={style}
    >
      {/* Aspect ratio box only if no fixed height */}
      {!fixedHeight && (
        <div
          style={{ aspectRatio: aspectRatio ?? '16/9' }}
          className="w-full bg-gradient-to-br from-theme-bg-subtle to-theme-border/30"
        />
      )}
      {fixedHeight && (
        <div className="h-full w-full bg-gradient-to-br from-theme-bg-subtle to-theme-border/30" />
      )}
    </div>
  );
}

// ─── Provider-specific sandbox policies ──────────────────────────────────────

function getSandboxPolicy(provider: string): string {
  switch (provider) {
    case 'cal':
    case 'calendly':
    case 'savvycal':
    case 'tally':
    case 'typeform':
    case 'google_forms':
      return 'allow-scripts allow-same-origin allow-popups allow-forms allow-popups-to-escape-sandbox';
    case 'youtube':
    case 'vimeo':
    case 'loom':
    case 'spotify':
    case 'apple_music':
    case 'soundcloud':
    case 'tiktok':
      return 'allow-scripts allow-same-origin allow-popups allow-presentation';
    case 'figma':
      return 'allow-scripts allow-same-origin allow-popups allow-forms';
    case 'codepen':
    case 'codesandbox':
      return 'allow-scripts allow-same-origin allow-modals allow-forms allow-popups';
    default:
      return 'allow-scripts allow-same-origin allow-popups allow-forms';
  }
}

function getAllowPolicy(provider: string): string {
  switch (provider) {
    case 'youtube':
    case 'vimeo':
    case 'loom':
      return 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
    case 'spotify':
    case 'apple_music':
    case 'soundcloud':
      return 'autoplay; clipboard-write; encrypted-media';
    default:
      return '';
  }
}

// ─── Props ───────────────────────────────────────────────────────────────────

interface RichMediaEmbedProps {
  data: ResolvedLinkData;
  title?: string;
  className?: string;
}

// ─── Component ───────────────────────────────────────────────────────────────

export function RichMediaEmbed({ data, title, className = '' }: RichMediaEmbedProps) {
  const [loaded, setLoaded] = useState(false);
  const { metadata, provider } = data;
  const iframeSrc = metadata.iframeSrc;

  if (!iframeSrc) {
    return (
      <div className="w-full rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg-subtle p-6 text-center text-sm text-theme-text-muted">
        Embed unavailable.
      </div>
    );
  }

  const iframeTitle = title ?? metadata.title ?? `${provider} embed`;
  const sandbox = getSandboxPolicy(provider);
  const allow = getAllowPolicy(provider);
  const fixedHeight = metadata.iframeFixedHeight;
  const aspectRatio = metadata.iframeAspectRatio;

  const wrapperStyle: React.CSSProperties = fixedHeight
    ? { height: fixedHeight }
    : {};

  const innerStyle: React.CSSProperties = !fixedHeight && aspectRatio && aspectRatio !== '0'
    ? { aspectRatio }
    : {};

  return (
    <div
      className={[
        'relative w-full overflow-hidden rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg-subtle',
        className,
      ].join(' ')}
      style={wrapperStyle}
    >
      {/* Skeleton shown until iframe loads */}
      {!loaded && (
        <div className="absolute inset-0 z-10">
          <IframeSkeleton aspectRatio={aspectRatio} fixedHeight={fixedHeight} />
        </div>
      )}

      <div className={['w-full h-full', !fixedHeight ? 'relative' : ''].join(' ')} style={innerStyle}>
        <iframe
          src={iframeSrc}
          title={iframeTitle}
          className={[
            'border-0',
            fixedHeight ? 'w-full h-full' : 'absolute inset-0 w-full h-full',
            !loaded ? 'opacity-0' : 'opacity-100 transition-opacity duration-300',
          ].join(' ')}
          loading="lazy"
          referrerPolicy="no-referrer"
          sandbox={sandbox}
          allow={allow || undefined}
          onLoad={() => setLoaded(true)}
          aria-label={iframeTitle}
        />
      </div>
    </div>
  );
}
