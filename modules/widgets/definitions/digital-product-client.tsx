"use client";

import React, { useState } from "react";
import { Loader2, ShoppingBag } from "lucide-react";
import type { WidgetEditorProps, WidgetRendererProps } from "../types";
import { sanitizePlainText, sanitizeUrl } from "../security";
import { MediaPicker } from "@/components/media/media-picker";
import type { DigitalProductContent, DigitalProductSettings } from "./digital-product";

export function DigitalProductEditor({
  content,
  settings,
  onChangeContent,
  onChangeSettings,
}: WidgetEditorProps<DigitalProductContent, DigitalProductSettings>) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Product Title
        </label>
        <input
          type="text"
          value={content.title}
          onChange={(e) => onChangeContent({ title: e.target.value })}
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
            Price (USD)
          </label>
          <input
            type="number"
            min={1}
            step={1}
            value={Math.round((content.priceCents || 1900) / 100)}
            onChange={(e) => {
              const dollars = Math.max(1, Number(e.target.value) || 1);
              onChangeContent({
                priceCents: Math.round(dollars * 100),
                priceDisplay: `$${dollars}`,
              });
            }}
            className="w-full rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs font-mono text-foreground"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
            Badge
          </label>
          <input
            type="text"
            value={settings.badge}
            onChange={(e) => onChangeSettings({ badge: e.target.value })}
            className="w-full rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs text-foreground"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Description
        </label>
        <textarea
          rows={2}
          value={content.description || ""}
          onChange={(e) => onChangeContent({ description: e.target.value })}
          className="w-full rounded-lg border border-border bg-background px-3 py-1.5 text-xs text-foreground resize-none"
        />
      </div>

      <MediaPicker
        label="Product Cover Image (optional)"
        value={content.coverUrl || ""}
        onChange={(url) => onChangeContent({ coverUrl: url })}
      />

      <div className="grid grid-cols-2 gap-2">
        <input
          type="text"
          value={content.ctaText}
          onChange={(e) => onChangeContent({ ctaText: e.target.value })}
          placeholder="Buy Now"
          className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs text-foreground"
        />
        <input
          type="url"
          value={content.checkoutUrl || ""}
          onChange={(e) => onChangeContent({ checkoutUrl: e.target.value })}
          placeholder="Stripe / Gumroad / URL"
          className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs text-foreground"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Dodo Product ID (optional native checkout)
        </label>
        <input
          type="text"
          value={content.dodoProductId || ""}
          onChange={(e) => onChangeContent({ dodoProductId: e.target.value })}
          placeholder="pdt_..."
          className="w-full rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-mono text-foreground"
        />
      </div>
    </div>
  );
}

export function DigitalProductRenderer({
  content,
  settings,
  isEditorPreview,
  widgetId,
  pageId,
}: WidgetRendererProps<DigitalProductContent, DigitalProductSettings>) {
  const [showEmailPrompt, setShowEmailPrompt] = useState(false);
  const [buyerEmail, setBuyerEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const safeCover = sanitizeUrl(content.coverUrl);

  const handlePurchase = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditorPreview) return;
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pageId,
          widgetId,
          productType: "digital",
          title: content.title,
          amountCents: content.priceCents,
          currency: "USD",
          buyerEmail,
          dodoProductId: content.dodoProductId,
          fallbackUrl: content.checkoutUrl,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        checkoutUrl?: string | null;
        message?: string;
        error?: string;
      };
      if (data.checkoutUrl) {
        const safe = sanitizeUrl(data.checkoutUrl);
        if (safe !== "#") window.open(safe, "_blank", "noopener,noreferrer");
      }
      setMessage(data.message || data.error || "Order initiated.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full overflow-hidden rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg">
      {safeCover && safeCover !== "#" && (
        <div className="aspect-[16/9] w-full overflow-hidden border-b border-theme-border bg-theme-bg-subtle">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={safeCover}
            alt={sanitizePlainText(content.title)}
            className="h-full w-full object-cover"
          />
        </div>
      )}

      <div className="p-5 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            {settings.badge && (
              <span className="inline-block rounded-full border border-theme-border bg-theme-bg-subtle px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-theme-accent">
                {sanitizePlainText(settings.badge)}
              </span>
            )}
            <h4 className="text-base font-semibold text-theme-text">
              {sanitizePlainText(content.title)}
            </h4>
          </div>
          <span className="shrink-0 rounded-full border border-theme-border bg-theme-bg-subtle px-3 py-1 text-xs font-mono font-bold text-theme-text">
            {sanitizePlainText(content.priceDisplay)}
          </span>
        </div>

        {content.description && (
          <p className="text-xs sm:text-sm text-theme-text-muted leading-relaxed">
            {sanitizePlainText(content.description)}
          </p>
        )}

        {showEmailPrompt && !isEditorPreview ? (
          <form onSubmit={handlePurchase} className="flex flex-col sm:flex-row gap-2 pt-1">
            <input
              type="email"
              required
              value={buyerEmail}
              onChange={(e) => setBuyerEmail(e.target.value)}
              placeholder="Email for delivery & receipt"
              className="flex-1 rounded-lg border border-theme-border bg-theme-bg-subtle px-3 py-2 text-xs text-theme-text"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-theme-text px-4 py-2 text-xs font-semibold text-theme-bg cursor-pointer"
            >
              {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              <span>Continue</span>
            </button>
          </form>
        ) : (
          <button
            type="button"
            onClick={() => !isEditorPreview && setShowEmailPrompt(true)}
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-theme-text py-2.5 text-xs font-semibold text-theme-bg hover:opacity-90 cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>
              {sanitizePlainText(content.ctaText)} · {sanitizePlainText(content.priceDisplay)}
            </span>
          </button>
        )}

        {message && <p className="text-xs text-emerald-600">{message}</p>}
      </div>
    </div>
  );
}
