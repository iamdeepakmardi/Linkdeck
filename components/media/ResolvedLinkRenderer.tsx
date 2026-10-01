'use client';

import React from 'react';
import type { ResolvedLinkData } from '@/modules/integrations/resolver';
import { RichMediaEmbed } from './RichMediaEmbed';
import { OpenGraphCard } from './OpenGraphCard';
import { GitHubPreviewCard } from './GitHubPreviewCard';
import { SmartLinkButton } from './SmartLinkButton';

interface ResolvedLinkRendererProps {
  data: ResolvedLinkData;
  className?: string;
  isEditorPreview?: boolean;
}

/**
 * Dispatches to the correct component based on resolved link type + provider.
 * This is the single component to use in widget renderers.
 */
export function ResolvedLinkRenderer({
  data,
  className,
  isEditorPreview,
}: ResolvedLinkRendererProps) {
  const { type, provider } = data;

  if (type === 'embed_iframe') {
    return (
      <RichMediaEmbed data={data} className={className} />
    );
  }

  if (type === 'public_card') {
    if (provider === 'github') {
      return <GitHubPreviewCard data={data} className={className} isEditorPreview={isEditorPreview} />;
    }
    // All other public cards (npm, pypi, bluesky, devto, rss) use OG card layout
    return <OpenGraphCard data={data} className={className} isEditorPreview={isEditorPreview} />;
  }

  if (type === 'smart_link') {
    return <SmartLinkButton data={data} className={className} isEditorPreview={isEditorPreview} />;
  }

  // og_preview (default)
  return <OpenGraphCard data={data} className={className} isEditorPreview={isEditorPreview} />;
}
