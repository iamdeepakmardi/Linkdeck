"use client";

import React, { useState } from "react";
import { Coffee, Heart, Loader2 } from "lucide-react";
import type { WidgetEditorProps, WidgetRendererProps } from "../types";
import { sanitizePlainText, sanitizeUrl } from "../security";
import type { TipJarContent, TipJarSettings } from "./tip-jar";

export function TipJarEditor({
  content,
  settings,
  onChangeContent,
  onChangeSettings,
}: WidgetEditorProps<TipJarContent, TipJarSettings>) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Title
        </label>
        <input
          type="text"
          value={content.title}
          onChange={(e) => onChangeContent({ title: e.target.value })}
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Subtitle (optional)
        </label>
        <textarea
          rows={2}
          value={content.description || ""}
          onChange={(e) => onChangeContent({ description: e.target.value })}
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground resize-none"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Preset Amounts (comma-separated USD)
        </label>
        <input
          type="text"
          value={content.presets.join(", ")}
          onChange={(e) => {
            const nums = e.target.value
              .split(",")
              .map((v) => parseInt(v.trim(), 10))
              .filter((n) => Number.isFinite(n) && n >= 1 && n <= 1000)
              .slice(0, 4);
            if (nums.length > 0) onChangeContent({ presets: nums });
          }}
          className="w-full rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-mono text-foreground"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Payout / Tip Link (Ko-fi, Stripe, BuyMeACoffee, or Dodo Product ID)
        </label>
        <input
          type="url"
          value={content.fallbackPaymentUrl || ""}
          onChange={(e) => onChangeContent({ fallbackPaymentUrl: e.target.value })}
          placeholder="https://buy.stripe.com/... or https://ko-fi.com/..."
          className="w-full rounded-lg border border-border bg-background px-3 py-1.5 text-xs text-foreground"
        />
      </div>

      <div className="space-y-2 pt-2 border-t border-border">
        <label className="flex items-center gap-2 text-xs font-medium text-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={settings.allowCustomAmount}
            onChange={(e) => onChangeSettings({ allowCustomAmount: e.target.checked })}
          />
          <span>Allow custom tip amount</span>
        </label>
        <label className="flex items-center gap-2 text-xs font-medium text-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={settings.allowSupporterNote}
            onChange={(e) => onChangeSettings({ allowSupporterNote: e.target.checked })}
          />
          <span>Allow supporter message note</span>
        </label>
      </div>
    </div>
  );
}

export function TipJarRenderer({
  content,
  settings,
  isEditorPreview,
  widgetId,
  pageId,
}: WidgetRendererProps<TipJarContent, TipJarSettings>) {
  const [selectedAmount, setSelectedAmount] = useState<number>(content.presets[1] ?? content.presets[0] ?? 5);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const effectiveDollars = customAmount ? Math.max(1, Number(customAmount) || selectedAmount) : selectedAmount;

  const handleTip = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditorPreview) {
      setStatusMsg(`Preview: $${effectiveDollars} tip selected`);
      return;
    }

    setLoading(true);
    setError(null);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pageId,
          widgetId,
          productType: "tip",
          title: content.title,
          amountCents: Math.round(effectiveDollars * 100),
          currency: content.currency || "USD",
          buyerEmail: email,
          note: settings.allowSupporterNote ? note : undefined,
          dodoProductId: content.dodoProductId,
          fallbackUrl: content.fallbackPaymentUrl,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        checkoutUrl?: string | null;
        message?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setError(data.error || "Unable to process tip.");
        return;
      }
      if (data.checkoutUrl) {
        const safe = sanitizeUrl(data.checkoutUrl);
        if (safe !== "#") {
          window.open(safe, "_blank", "noopener,noreferrer");
        }
      }
      setStatusMsg(data.message || "Thank you for your support!");
    } catch {
      setError("Network error initiating tip.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg p-5 space-y-4">
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-theme-border bg-theme-bg-subtle text-theme-accent">
          <Coffee className="h-4 w-4" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-theme-text">
            {sanitizePlainText(content.title)}
          </h3>
          {content.description && (
            <p className="text-xs text-theme-text-muted mt-0.5">
              {sanitizePlainText(content.description)}
            </p>
          )}
        </div>
      </div>

      <form onSubmit={handleTip} className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {content.presets.map((amt) => {
            const active = !customAmount && selectedAmount === amt;
            return (
              <button
                key={amt}
                type="button"
                onClick={() => {
                  setCustomAmount("");
                  setSelectedAmount(amt);
                }}
                className={`flex-1 min-w-[64px] rounded-lg border py-2 text-xs font-mono font-bold transition cursor-pointer ${
                  active
                    ? "border-theme-text bg-theme-text text-theme-bg"
                    : "border-theme-border bg-theme-bg-subtle text-theme-text hover:border-theme-text/50"
                }`}
              >
                ${amt}
              </button>
            );
          })}

          {settings.allowCustomAmount && (
            <input
              type="number"
              min={1}
              max={1000}
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              placeholder="Custom $"
              className="w-24 rounded-lg border border-theme-border bg-theme-bg-subtle px-2.5 py-2 text-xs font-mono text-theme-text focus:outline-none"
            />
          )}
        </div>

        <input
          type="email"
          required={!isEditorPreview}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email for receipt"
          className="w-full rounded-lg border border-theme-border bg-theme-bg-subtle px-3 py-2 text-xs text-theme-text focus:outline-none"
        />

        {settings.allowSupporterNote && (
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Say something nice (optional)"
            className="w-full rounded-lg border border-theme-border bg-theme-bg-subtle px-3 py-2 text-xs text-theme-text focus:outline-none"
          />
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-theme-text py-2.5 text-xs font-semibold text-theme-bg hover:opacity-90 disabled:opacity-50 cursor-pointer"
        >
          {loading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Heart className="h-3.5 w-3.5" />
          )}
          <span>Support ${effectiveDollars}</span>
        </button>

        {statusMsg && <p className="text-xs text-emerald-600 text-center">{statusMsg}</p>}
        {error && <p className="text-xs text-red-500 text-center">{error}</p>}
      </form>
    </div>
  );
}
