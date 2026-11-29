"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import type { WidgetEditorProps, WidgetRendererProps } from "../types";
import { sanitizePlainText } from "../security";
import type { NewsletterContent, NewsletterSettings } from "./newsletter";

export function NewsletterEditor({
  content,
  settings,
  onChangeContent,
  onChangeSettings,
}: WidgetEditorProps<NewsletterContent, NewsletterSettings>) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Heading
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
          Description (optional)
        </label>
        <textarea
          rows={2}
          value={content.description || ""}
          onChange={(e) => onChangeContent({ description: e.target.value })}
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground resize-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <input
          type="text"
          value={content.buttonText}
          onChange={(e) => onChangeContent({ buttonText: e.target.value })}
          placeholder="Subscribe"
          className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs text-foreground"
        />
        <input
          type="text"
          value={content.placeholder}
          onChange={(e) => onChangeContent({ placeholder: e.target.value })}
          placeholder="you@domain.com"
          className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs text-foreground"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Success Confirmation
        </label>
        <input
          type="text"
          value={content.successMessage}
          onChange={(e) => onChangeContent({ successMessage: e.target.value })}
          className="w-full rounded-lg border border-border bg-background px-3 py-1.5 text-xs text-foreground"
        />
      </div>

      <label className="flex items-center gap-2 text-xs font-medium text-foreground pt-2 border-t border-border cursor-pointer">
        <input
          type="checkbox"
          checked={settings.collectName}
          onChange={(e) => onChangeSettings({ collectName: e.target.checked })}
        />
        <span>Also ask for subscriber&apos;s first name</span>
      </label>
    </div>
  );
}

export function NewsletterRenderer({
  content,
  settings,
  isEditorPreview,
  widgetId,
  pageId,
}: WidgetRendererProps<NewsletterContent, NewsletterSettings>) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditorPreview) {
      setDone(true);
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          name: settings.collectName ? name : undefined,
          pageId,
          widgetId,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Failed to subscribe.");
        return;
      }
      setDone(true);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg-subtle p-5 space-y-3">
      <div>
        <h3 className="text-base font-semibold text-theme-text">
          {sanitizePlainText(content.title)}
        </h3>
        {content.description && (
          <p className="text-xs text-theme-text-muted mt-1 leading-relaxed">
            {sanitizePlainText(content.description)}
          </p>
        )}
      </div>

      {done ? (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-medium text-theme-text">
          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
          <span>{sanitizePlainText(content.successMessage)}</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-2">
          {settings.collectName && (
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="First name"
              className="w-full rounded-lg border border-theme-border bg-theme-bg px-3 py-2 text-xs text-theme-text focus:outline-none"
            />
          )}
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={sanitizePlainText(content.placeholder) || "you@domain.com"}
              className="flex-1 rounded-lg border border-theme-border bg-theme-bg px-3 py-2 text-xs text-theme-text focus:outline-none"
            />
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-theme-text px-4 py-2 text-xs font-semibold text-theme-bg hover:opacity-90 disabled:opacity-50 cursor-pointer shrink-0"
            >
              {submitting ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <span>{sanitizePlainText(content.buttonText) || "Subscribe"}</span>
              )}
            </button>
          </div>
          {error && <p className="text-xs text-red-500">{error}</p>}
        </form>
      )}
    </div>
  );
}
