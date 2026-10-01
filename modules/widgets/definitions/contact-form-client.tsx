"use client";

import React, { useActionState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import type { WidgetEditorProps, WidgetRendererProps } from "../types";
import { sanitizePlainText } from "../security";
import type { ContactFormContent, ContactFormSettings } from "./contact-form";

export function ContactFormEditor({
  content,
  settings,
  onChangeContent,
  onChangeSettings,
}: WidgetEditorProps<ContactFormContent, ContactFormSettings>) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Form Title
        </label>
        <input
          type="text"
          value={content.title}
          onChange={(e) => onChangeContent({ title: e.target.value })}
          placeholder="Get in Touch"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Subtitle / Instructions
        </label>
        <textarea
          rows={2}
          value={content.description}
          onChange={(e) => onChangeContent({ description: e.target.value })}
          placeholder="Feel free to reach out for advisory or project inquiries."
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none resize-none"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Success Confirmation Message
        </label>
        <input
          type="text"
          value={content.successMessage}
          onChange={(e) => onChangeContent({ successMessage: e.target.value })}
          placeholder="Message sent! I'll get back to you shortly."
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
      </div>

      <div className="pt-2 border-t border-border">
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Submit Button Text
        </label>
        <input
          type="text"
          value={settings.buttonText}
          onChange={(e) => onChangeSettings({ buttonText: e.target.value })}
          placeholder="Send Message"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
        />
      </div>
    </div>
  );
}

export function ContactFormRenderer({
  content,
  settings,
  isEditorPreview,
  widgetId,
  pageId,
}: WidgetRendererProps<ContactFormContent, ContactFormSettings>) {
  const [state, formAction, isPending] = useActionState(
    async (_prev: { error?: string; success?: boolean } | null, formData: FormData) => {
      if (isEditorPreview) {
        return { success: true };
      }

      // Check honeypot field
      if (formData.get("_hp")) {
        return { success: true }; // Silently reject bots
      }

      const raw = {
        name: formData.get("name"),
        email: formData.get("email"),
        message: formData.get("message"),
        widgetId: formData.get("widgetId") || widgetId,
        pageId: formData.get("pageId") || pageId,
      };

      try {
        const res = await fetch("/api/forms/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(raw),
        });

        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          return { error: (err as { error?: string }).error || "Failed to submit note. Please try again." };
        }

        return { success: true };
      } catch {
        return { error: "Network error. Please try again." };
      }
    },
    null
  );

  return (
    <div className="w-full rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg p-5 shadow-xs">
      <div className="mb-5 text-left">
        <h3 className="text-base font-semibold text-theme-text">
          {sanitizePlainText(content.title)}
        </h3>
        {content.description && (
          <p className="text-xs text-theme-text-muted mt-1 leading-relaxed">
            {sanitizePlainText(content.description)}
          </p>
        )}
      </div>

      {state?.success ? (
        <div className="rounded-[var(--radius,12px)] border border-emerald-500/20 bg-emerald-500/10 p-5 text-center space-y-2">
          <CheckCircle2 className="mx-auto h-6 w-6 text-emerald-600 dark:text-emerald-400" />
          <p className="text-xs font-medium text-theme-text">
            {sanitizePlainText(content.successMessage) || "Thank you! Your note has been received."}
          </p>
        </div>
      ) : (
        <form action={formAction} className="space-y-3.5">
          {state?.error && (
            <div
              role="alert"
              className="rounded-[calc(var(--radius,12px)-4px)] border border-red-500/20 bg-red-500/10 p-2.5 text-xs text-red-600 dark:text-red-400"
            >
              {state.error}
            </div>
          )}

          {/* Honeypot hidden input for spam bots */}
          <input type="text" name="_hp" className="hidden" tabIndex={-1} autoComplete="off" />
          <input type="hidden" name="widgetId" value={widgetId || ""} />
          <input type="hidden" name="pageId" value={pageId || ""} />

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
              Your Name
            </label>
            <input
              type="text"
              name="name"
              required
              placeholder="Alex"
              className="w-full rounded-[calc(var(--radius,12px)-4px)] border border-theme-border bg-theme-bg-subtle px-3 py-2 text-xs text-theme-text placeholder:text-theme-text-muted/60 focus:border-theme-text focus:outline-none transition"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
              Your Email
            </label>
            <input
              type="email"
              name="email"
              required
              placeholder="alex@domain.com"
              className="w-full rounded-[calc(var(--radius,12px)-4px)] border border-theme-border bg-theme-bg-subtle px-3 py-2 text-xs text-theme-text placeholder:text-theme-text-muted/60 focus:border-theme-text focus:outline-none transition"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
              Message
            </label>
            <textarea
              name="message"
              required
              rows={3}
              placeholder="Hi there, I wanted to reach out regarding..."
              className="w-full rounded-[calc(var(--radius,12px)-4px)] border border-theme-border bg-theme-bg-subtle px-3 py-2 text-xs text-theme-text placeholder:text-theme-text-muted/60 focus:border-theme-text focus:outline-none resize-none transition"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-[calc(var(--radius,12px)-4px)] bg-theme-text px-4 py-2.5 text-xs font-semibold text-theme-bg hover:opacity-90 disabled:opacity-50 transition-all duration-140 cursor-pointer shadow-xs"
          >
            {isPending ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span>{sanitizePlainText(settings.buttonText) || "Send Message"}</span>
                <Send className="h-3 w-3" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
