"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  ChevronRight,
  FolderGit2,
  Github,
  Globe,
  Link2,
  Mail,
  Send,
  Sparkles,
  Twitter,
} from "lucide-react";

export function HeroInteractiveDemo() {
  const [mode, setMode] = useState<"bio" | "open">("bio");
  const [formSent, setFormSent] = useState(false);
  const [formMessage, setFormMessage] = useState("");

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formMessage.trim()) return;
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setFormMessage("");
    }, 3000);
  };

  return (
    <div className="w-full max-w-[480px] mx-auto text-left">
      {/* Device Chrome / Frame */}
      <div className="rounded-2xl border border-border bg-background transition-fast overflow-hidden">
        {/* Browser Top Bar with Mode Switcher */}
        <div className="flex items-center justify-between border-b border-border bg-theme-bg-subtle/80 px-4 py-2.5">
          {/* Monospace URL Pill */}
          <div className="flex items-center gap-2 text-[11px] font-mono text-theme-text-muted truncate">
            <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
            <span className="truncate">linkdeck.dev/alex</span>
          </div>

          {/* Mode Switcher Toggle */}
          <div
            role="tablist"
            aria-label="Preview mode selection"
            className="flex items-center rounded-lg border border-border bg-background p-0.5 text-[11px]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "bio"}
              onClick={() => setMode("bio")}
              className={`rounded-md px-2.5 py-1 font-medium transition-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground ${
                mode === "bio"
                  ? "bg-foreground text-background"
                  : "text-theme-text-muted hover:text-foreground"
              }`}
            >
              Bio Mode
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "open"}
              onClick={() => setMode("open")}
              className={`rounded-md px-2.5 py-1 font-medium transition-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground ${
                mode === "open"
                  ? "bg-foreground text-background"
                  : "text-theme-text-muted hover:text-foreground"
              }`}
            >
              Open Site
            </button>
          </div>
        </div>

        {/* Device Viewport Canvas */}
        <div className="p-6 space-y-5 max-h-[500px] overflow-y-auto">
          {/* Profile Header */}
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-border bg-theme-bg-subtle text-base font-semibold text-foreground">
              AR
              <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-background bg-emerald-500" />
            </div>
            <h2 className="text-xl font-normal tracking-tight text-foreground font-display">
              Alex Rivera
            </h2>
            <p className="mt-1 text-xs text-theme-text-muted max-w-[32ch] leading-relaxed">
              Systems engineer and product designer. Writing on distributed systems and craft.
            </p>

            {/* Social Links Row */}
            <div className="mt-3 flex items-center gap-3 text-theme-text-muted">
              <span className="p-1 hover:text-foreground transition-fast">
                <Github className="h-3.5 w-3.5" />
              </span>
              <span className="p-1 hover:text-foreground transition-fast">
                <Twitter className="h-3.5 w-3.5" />
              </span>
              <span className="p-1 hover:text-foreground transition-fast">
                <Mail className="h-3.5 w-3.5" />
              </span>
              <span className="p-1 hover:text-foreground transition-fast">
                <Globe className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>

          {/* Mode 1: Pure Bio Links */}
          {mode === "bio" && (
            <div className="space-y-2.5 pt-1">
              {/* Signature Link Button 1 */}
              <div className="group w-full py-3 px-4 rounded-xl border border-border bg-theme-bg-subtle/30 hover:border-foreground/40 transition-fast flex items-center justify-between cursor-pointer">
                <div className="flex items-start gap-3 min-w-0">
                  <Link2 className="h-4 w-4 shrink-0 text-theme-text-muted group-hover:text-foreground transition-fast mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-foreground truncate">
                      Read Architecture Notes
                    </div>
                    <div className="text-[11px] text-theme-text-muted truncate mt-0.5">
                      10 essays on distributed state and edge caching
                    </div>
                  </div>
                </div>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-theme-text-muted group-hover:translate-x-0.5 group-hover:text-foreground transition-fast" />
              </div>

              {/* Signature Link Button 2 */}
              <div className="group w-full py-3 px-4 rounded-xl border border-border bg-theme-bg-subtle/30 hover:border-foreground/40 transition-fast flex items-center justify-between cursor-pointer">
                <div className="flex items-start gap-3 min-w-0">
                  <FolderGit2 className="h-4 w-4 shrink-0 text-theme-text-muted group-hover:text-foreground transition-fast mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-foreground truncate">
                      Open Source Tools
                    </div>
                    <div className="text-[11px] text-theme-text-muted truncate mt-0.5">
                      High-performance TypeScript and Rust utilities
                    </div>
                  </div>
                </div>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-theme-text-muted group-hover:translate-x-0.5 group-hover:text-foreground transition-fast" />
              </div>

              {/* Signature Link Button 3 */}
              <div className="group w-full py-3 px-4 rounded-xl border border-border bg-theme-bg-subtle/30 hover:border-foreground/40 transition-fast flex items-center justify-between cursor-pointer">
                <div className="flex items-start gap-3 min-w-0">
                  <Briefcase className="h-4 w-4 shrink-0 text-theme-text-muted group-hover:text-foreground transition-fast mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-foreground truncate">
                      Book Advisory Session
                    </div>
                    <div className="text-[11px] text-theme-text-muted truncate mt-0.5">
                      Advising seed and series-A engineering teams
                    </div>
                  </div>
                </div>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-theme-text-muted group-hover:translate-x-0.5 group-hover:text-foreground transition-fast" />
              </div>
            </div>
          )}

          {/* Mode 2: Expanded Website with Rich Widgets */}
          {mode === "open" && (
            <div className="space-y-3 pt-1">
              {/* Featured Project Card Widget */}
              <div className="rounded-xl border border-border bg-theme-bg-subtle/40 p-3.5 text-left transition-fast">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-theme-text-muted">
                    Featured Project
                  </span>
                  <span className="flex items-center gap-1 text-[10px] text-theme-text-muted">
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
                <h3 className="mt-1 text-xs font-semibold text-foreground">
                  Hyperdrive Edge Cache
                </h3>
                <p className="mt-0.5 text-[11px] text-theme-text-muted leading-relaxed">
                  Sub-10ms PostgreSQL pooling layer designed for Cloudflare Workers runtime.
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  <span className="rounded border border-border bg-background px-1.5 py-0.5 text-[9px] font-mono text-theme-text-muted">
                    Workers
                  </span>
                  <span className="rounded border border-border bg-background px-1.5 py-0.5 text-[9px] font-mono text-theme-text-muted">
                    TypeScript
                  </span>
                  <span className="rounded border border-border bg-background px-1.5 py-0.5 text-[9px] font-mono text-theme-text-muted">
                    Prisma
                  </span>
                </div>
              </div>

              {/* Service Offering Widget */}
              <div className="rounded-xl border border-border bg-theme-bg-subtle/40 p-3.5 text-left">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-medium text-foreground">
                    Architecture Audit
                  </h3>
                  <span className="text-[11px] font-mono text-foreground">
                    $2,500
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-theme-text-muted leading-relaxed">
                  Deep review of your Next.js and Cloudflare edge deployment with tailored recommendations.
                </p>
              </div>

              {/* Interactive Quick Contact Widget */}
              <div className="rounded-xl border border-border bg-background p-3.5 text-left">
                <div className="text-[10px] font-mono uppercase tracking-wider text-theme-text-muted mb-2">
                  Send a Direct Note
                </div>
                {formSent ? (
                  <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-2.5 text-xs text-emerald-600 dark:text-emerald-400">
                    <Check className="h-3.5 w-3.5 shrink-0" />
                    <span>Message received. Alex will respond via email.</span>
                  </div>
                ) : (
                  <form onSubmit={handleSendMessage} className="space-y-2">
                    <input
                      type="text"
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      placeholder="Ask about consulting, speaking, or code..."
                      className="w-full rounded-lg border border-border bg-transparent px-3 py-1.5 text-xs text-foreground placeholder:text-theme-text-muted/60 focus:border-foreground focus:outline-none transition-fast"
                    />
                    <button
                      type="submit"
                      className="inline-flex h-7 items-center justify-center gap-1.5 rounded-md bg-foreground px-3 text-[11px] font-medium text-background hover:opacity-85 transition-fast"
                    >
                      <Send className="h-3 w-3" />
                      <span>Send note</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}

          {/* Footer inside preview */}
          <div className="pt-2 text-center border-t border-border/40">
            <span className="text-[10px] text-theme-text-muted font-mono">
              Powered by Linkdeck
            </span>
          </div>
        </div>
      </div>

      {/* Helpful Hint under the Frame */}
      <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-theme-text-muted">
        <Sparkles className="h-3.5 w-3.5 text-foreground/70" />
        <span>
          Toggle between <strong className="font-medium text-foreground">Bio Mode</strong> and{" "}
          <strong className="font-medium text-foreground">Open Site</strong> to see the transformation.
        </span>
      </div>
    </div>
  );
}
