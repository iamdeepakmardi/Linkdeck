"use client";

import React, { useState } from "react";
import { ChevronRight, Link2, Loader2, Sparkles } from "lucide-react";
import type { WidgetEditorProps, WidgetRendererProps } from "../types";
import { sanitizePlainText, sanitizeUrl } from "../security";
import type { ResolvedLinkData } from "@/modules/integrations/resolver";
import { ResolvedLinkRenderer } from "@/components/media/ResolvedLinkRenderer";
import type { LinkButtonContent, LinkButtonSettings } from "./link-button";

export function LinkButtonEditor({
  content,
  settings,
  onChangeContent,
  onChangeSettings,
}: WidgetEditorProps<LinkButtonContent, LinkButtonSettings>) {
  const [resolving, setResolving] = useState(false);
  const [resolveError, setResolveError] = useState<string | null>(null);

  const handleSmartResolve = async () => {
    if (!content.url?.trim()) return;
    setResolving(true);
    setResolveError(null);
    try {
      const res = await fetch("/api/resolve-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: content.url }),
      });
      if (!res.ok) {
        setResolveError("Could not resolve URL metadata.");
        return;
      }
      const data = (await res.json()) as ResolvedLinkData;
      onChangeContent({
        resolvedData: data as unknown as LinkButtonContent["resolvedData"],
        ...(data.metadata?.title && (!content.title || content.title === "Read My Latest Essay")
          ? { title: data.metadata.title.slice(0, 100) }
          : {}),
        ...(data.metadata?.description && !content.description
          ? { description: data.metadata.description.slice(0, 160) }
          : {}),
      });
      onChangeSettings({ smartMode: true });
    } catch {
      setResolveError("Network error resolving link.");
    } finally {
      setResolving(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Button Label
        </label>
        <input
          type="text"
          value={content.title}
          onChange={(e) => onChangeContent({ title: e.target.value })}
          placeholder="My Portfolio"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-1">
          <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted">
            Target URL
          </label>
          <button
            type="button"
            onClick={handleSmartResolve}
            disabled={resolving || !content.url}
            className="inline-flex items-center gap-1 rounded-md border border-black bg-[#FFE600] px-2 py-0.5 text-[10px] font-black uppercase text-black hover:opacity-90 disabled:opacity-50 cursor-pointer"
          >
            {resolving ? (
              <Loader2 className="h-3 w-3 animate-spin" />
            ) : (
              <Sparkles className="h-3 w-3" />
            )}
            <span>{resolving ? "Resolving..." : "Smart Resolve"}</span>
          </button>
        </div>
        <input
          type="url"
          value={content.url}
          onChange={(e) => onChangeContent({ url: e.target.value })}
          placeholder="https://github.com/..., https://cal.com/..., https://..."
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
        {resolveError && <p className="text-[11px] text-red-500 mt-1">{resolveError}</p>}
        {content.resolvedData && (
          <p className="text-[11px] text-emerald-600 mt-1 font-mono">
            Resolved as {content.resolvedData.type} ({content.resolvedData.provider})
          </p>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Subtitle / Details (optional)
        </label>
        <input
          type="text"
          value={content.description || ""}
          onChange={(e) => onChangeContent({ description: e.target.value })}
          placeholder="Articles, case studies, and code experiments"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
            Badge Pill (optional)
          </label>
          <input
            type="text"
            value={content.badgeText || ""}
            onChange={(e) => onChangeContent({ badgeText: e.target.value })}
            placeholder="NEW / HOT"
            maxLength={24}
            className="w-full rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs text-foreground focus:border-foreground focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
            Animation
          </label>
          <select
            value={settings.animation || "none"}
            onChange={(e) =>
              onChangeSettings({
                animation: e.target.value as "none" | "pulse" | "wiggle" | "glow",
              })
            }
            className="w-full rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs text-foreground focus:outline-none"
          >
            <option value="none">None</option>
            <option value="pulse">Pulse</option>
            <option value="wiggle">Attention Wiggle</option>
            <option value="glow">Ambient Glow</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Thumbnail Image URL (optional)
        </label>
        <input
          type="url"
          value={content.thumbnailUrl || ""}
          onChange={(e) => onChangeContent({ thumbnailUrl: e.target.value })}
          placeholder="https://..."
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:border-foreground focus:outline-none"
        />
      </div>

      <div className="space-y-2 pt-2 border-t border-border">
        <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-foreground">
          <input
            type="checkbox"
            checked={Boolean(settings.smartMode)}
            onChange={(e) => onChangeSettings({ smartMode: e.target.checked })}
            className="rounded border-border text-foreground"
          />
          <span>Smart Rich Card / Auto-Embed mode</span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-foreground">
          <input
            type="checkbox"
            checked={settings.showChevron}
            onChange={(e) => onChangeSettings({ showChevron: e.target.checked })}
            className="rounded border-border text-foreground"
          />
          <span>Show trailing chevron arrow</span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-foreground">
          <input
            type="checkbox"
            checked={settings.highlight}
            onChange={(e) => onChangeSettings({ highlight: e.target.checked })}
            className="rounded border-border text-foreground"
          />
          <span>Highlight button with border ring</span>
        </label>
      </div>
    </div>
  );
}

export function LinkButtonRenderer({
  content,
  settings,
  isEditorPreview,
}: WidgetRendererProps<LinkButtonContent, LinkButtonSettings>) {
  if (settings.smartMode && content.resolvedData) {
    return (
      <ResolvedLinkRenderer
        data={content.resolvedData as unknown as ResolvedLinkData}
        isEditorPreview={isEditorPreview}
      />
    );
  }

  const safeHref = sanitizeUrl(content.url);
  const safeThumb = sanitizeUrl(content.thumbnailUrl);
  const target = settings.openInNewTab ? "_blank" : undefined;
  const rel = settings.openInNewTab ? "noopener noreferrer" : undefined;

  const animClass =
    settings.animation === "pulse"
      ? "animate-ld-pulse"
      : settings.animation === "wiggle"
      ? "animate-ld-wiggle"
      : settings.animation === "glow"
      ? "animate-ld-glow"
      : "";

  const contentElement = (
    <div
      className={`ld-link-btn group w-full py-[18px] px-5 rounded-[var(--radius,12px)] border bg-transparent transition-all duration-140 ease-out flex items-center justify-between gap-4 text-left ${animClass} ${
        settings.highlight
          ? "border-theme-text"
          : "border-theme-border hover:border-theme-text/40"
      }`}
    >
      <div className="flex items-center gap-3.5 min-w-0 flex-1">
        {safeThumb && safeThumb !== "#" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={safeThumb}
            alt=""
            className="h-9 w-9 shrink-0 rounded-lg object-cover border border-theme-border"
          />
        ) : (
          <Link2 className="h-4 w-4 shrink-0 text-theme-text-muted transition-colors duration-140 ease-out group-hover:text-theme-accent" />
        )}
        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-medium text-base leading-snug text-theme-text truncate text-left">
              {sanitizePlainText(content.title) || "Link Title"}
            </span>
            {content.badgeText && (
              <span className="shrink-0 rounded-full border border-theme-border bg-theme-bg-subtle px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider text-theme-accent">
                {sanitizePlainText(content.badgeText)}
              </span>
            )}
          </div>
          {content.description && (
            <span className="text-sm text-theme-text-muted mt-1 text-left line-clamp-2 leading-relaxed">
              {sanitizePlainText(content.description)}
            </span>
          )}
        </div>
      </div>

      {settings.showChevron && (
        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-theme-text-muted transition-transform duration-140 ease-out group-hover:translate-x-0.5 group-hover:text-theme-text" />
      )}
    </div>
  );

  if (isEditorPreview) {
    return <div className="w-full">{contentElement}</div>;
  }

  return (
    <a
      href={safeHref}
      target={target}
      rel={rel}
      className="block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-accent focus-visible:ring-offset-2 rounded-[var(--radius,12px)]"
    >
      {contentElement}
    </a>
  );
}
