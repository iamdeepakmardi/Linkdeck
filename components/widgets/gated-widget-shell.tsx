"use client";

import React, { useState } from "react";
import { Lock, ShieldAlert, Unlock } from "lucide-react";
import { getWidgetDefinition } from "@/modules/widgets/registry";

interface GatedWidgetShellProps {
  widgetId: string;
  pageId: string;
  widgetType: string;
  gateType: "age18" | "passcode";
  gateLabel?: string;
  /** Only provided immediately for age18 gates; passcode gates fetch content upon unlock */
  content?: Record<string, unknown>;
  settings?: Record<string, unknown>;
}

export function GatedWidgetShell({
  widgetId,
  pageId,
  widgetType,
  gateType,
  gateLabel,
  content: initialContent,
  settings: initialSettings,
}: GatedWidgetShellProps) {
  const [unlocked, setUnlocked] = useState(false);
  const [unlockedContent, setUnlockedContent] = useState<Record<string, unknown> | undefined>(
    initialContent
  );
  const [unlockedSettings, setUnlockedSettings] = useState<Record<string, unknown> | undefined>(
    initialSettings
  );
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (unlocked && unlockedContent) {
    const def = getWidgetDefinition(widgetType);
    if (!def) return null;
    const Renderer = def.Renderer;
    return (
      <Renderer
        content={unlockedContent}
        settings={unlockedSettings || {}}
        widgetId={widgetId}
        pageId={pageId}
      />
    );
  }

  const handlePasscodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passcode.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/widgets/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ widgetId, passcode: passcode.trim() }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        content?: Record<string, unknown>;
        settings?: Record<string, unknown>;
      };
      if (!res.ok || !data.ok) {
        setError(data.error || "Incorrect passcode.");
        return;
      }
      setUnlockedContent(data.content);
      setUnlockedSettings(data.settings);
      setUnlocked(true);
    } catch {
      setError("Network error verifying passcode.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg-subtle p-5 text-center space-y-3">
      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-theme-border bg-theme-bg text-theme-text">
        {gateType === "age18" ? (
          <ShieldAlert className="h-4 w-4" />
        ) : (
          <Lock className="h-4 w-4" />
        )}
      </div>

      <div>
        <h4 className="text-sm font-semibold text-theme-text">
          {gateLabel ||
            (gateType === "age18" ? "Sensitive Content (18+)" : "Locked Content")}
        </h4>
        <p className="text-xs text-theme-text-muted mt-1">
          {gateType === "age18"
            ? "Confirm you are 18 or older to reveal this content."
            : "Enter the access passcode to unlock this block."}
        </p>
      </div>

      {gateType === "age18" ? (
        <button
          type="button"
          onClick={() => setUnlocked(true)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-theme-text px-4 py-2 text-xs font-semibold text-theme-bg hover:opacity-90 cursor-pointer"
        >
          <Unlock className="h-3.5 w-3.5" />
          <span>I am 18+ · Reveal</span>
        </button>
      ) : (
        <form onSubmit={handlePasscodeSubmit} className="flex flex-col sm:flex-row gap-2 max-w-xs mx-auto">
          <input
            type="password"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            placeholder="Enter passcode"
            className="flex-1 rounded-lg border border-theme-border bg-theme-bg px-3 py-1.5 text-xs text-theme-text focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-theme-text px-3.5 py-1.5 text-xs font-semibold text-theme-bg hover:opacity-90 disabled:opacity-50 cursor-pointer"
          >
            {loading ? "..." : "Unlock"}
          </button>
        </form>
      )}

      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
