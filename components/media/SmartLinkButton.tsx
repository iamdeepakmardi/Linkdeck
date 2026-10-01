'use client';

import React from 'react';
import {
  CreditCard, ShoppingBag, ShoppingCart, Coffee, Heart, HeartHandshake,
  Calendar, CalendarCheck, CalendarPlus, CalendarRange,
  Github, Twitter, Linkedin, Instagram, Youtube, Music, Music2, Radio,
  Code, Code2, Terminal, Zap, Package, Box,
  BookOpen, FileText, Layers, Rocket, Figma,
  Video, Film, Mail, Rss, Users, Wallet,
  ExternalLink, Cloud, Tv2,
  type LucideIcon,
} from 'lucide-react';
import type { ResolvedLinkData } from '@/modules/integrations/resolver';

// ─── Icon map ────────────────────────────────────────────────────────────────

const ICON_MAP: Record<string, LucideIcon> = {
  CreditCard, ShoppingBag, ShoppingCart, Coffee, Heart, HeartHandshake,
  Calendar, CalendarCheck, CalendarPlus, CalendarRange,
  Github, Twitter, Linkedin, Instagram, Youtube, Music, Music2, Radio,
  Code, Code2, Terminal, Zap, Package, Box,
  BookOpen, FileText, Layers, Rocket, Figma,
  Video, Film, Mail, Rss, Users, Wallet,
  Cloud, Tv2,
};

function getIcon(name?: string): LucideIcon {
  return (name && ICON_MAP[name]) ? ICON_MAP[name] : ExternalLink;
}

// ─── Badge variants ───────────────────────────────────────────────────────────

const BADGE_STYLES: Record<string, string> = {
  payment:   'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25',
  tip:       'bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/25',
  schedule:  'bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/25',
  social:    'bg-violet-500/15 text-violet-600 dark:text-violet-400 border border-violet-500/25',
  developer: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/25',
  neutral:   'bg-zinc-500/15 text-zinc-600 dark:text-zinc-400 border border-zinc-500/25',
};

// ─── Props ────────────────────────────────────────────────────────────────────

interface SmartLinkButtonProps {
  data: ResolvedLinkData;
  /** Override label displayed on the button */
  label?: string;
  className?: string;
  isEditorPreview?: boolean;
}

// ─── Component ───────────────────────────────────────────────────────────────

export function SmartLinkButton({
  data,
  label,
  className = '',
  isEditorPreview = false,
}: SmartLinkButtonProps) {
  const { metadata, originalUrl } = data;
  const displayTitle = label ?? metadata.title ?? metadata.siteName ?? originalUrl;
  const badge = metadata.badge;
  const badgeStyle = badge ? BADGE_STYLES[badge.variant] ?? BADGE_STYLES.neutral : '';

  const content = (
    <div
      className={[
        'group relative w-full flex items-center justify-between gap-3',
        'px-5 py-[18px] rounded-[var(--radius,12px)]',
        'border border-theme-border bg-transparent',
        'transition-all duration-[140ms] ease-out',
        'hover:border-theme-text/40 hover:bg-theme-bg-subtle',
        className,
      ].join(' ')}
    >
      {/* Left: icon + text */}
      <div className="flex items-center gap-3 min-w-0 flex-1">
        {/* Provider icon */}
        <span
          className="shrink-0 flex h-8 w-8 items-center justify-center rounded-lg border border-theme-border bg-theme-bg-subtle transition-colors duration-[140ms] group-hover:border-theme-text/20"
          aria-hidden="true"
        >
          {React.createElement(getIcon(metadata.icon), {
            className: 'h-4 w-4 text-theme-text-muted transition-colors duration-[140ms] group-hover:text-theme-accent',
          })}
        </span>

        {/* Text block */}
        <div className="flex flex-col min-w-0">
          <span className="font-medium text-base leading-snug text-theme-text truncate">
            {displayTitle}
          </span>
          {metadata.description && (
            <span className="mt-0.5 text-sm text-theme-text-muted line-clamp-1 leading-relaxed">
              {metadata.description}
            </span>
          )}
        </div>
      </div>

      {/* Right: badge */}
      {badge && (
        <span
          className={[
            'shrink-0 text-[11px] font-semibold leading-none px-2 py-1 rounded-md tracking-wide uppercase',
            badgeStyle,
          ].join(' ')}
        >
          {badge.text}
        </span>
      )}
    </div>
  );

  if (isEditorPreview) {
    return <div className="w-full">{content}</div>;
  }

  return (
    <a
      href={originalUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-accent focus-visible:ring-offset-2 rounded-[var(--radius,12px)]"
      aria-label={`${displayTitle}${badge ? ` — ${badge.text}` : ''}`}
    >
      {content}
    </a>
  );
}
