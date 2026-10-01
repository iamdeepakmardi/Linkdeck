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
  Headphones,
  Link2,
  Mail,
  Send,
  Sparkles,
  Twitter,
} from "lucide-react";
import { SHIPPED_THEMES, getThemeCssVariables } from "@/modules/themes/tokens";

export function HeroInteractiveDemo() {
  const [mode, setMode] = useState<"bio" | "open">("bio");
  const [activeTheme, setActiveTheme] = useState<string>("clean");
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

  // Get theme tokens with dark overrides so the canvas is dark & rich
  const baseTheme = SHIPPED_THEMES[activeTheme] || SHIPPED_THEMES.clean;
  const currentThemeTokens = {
    ...baseTheme.tokens,
    ...(baseTheme.darkTokens || {}),
    bg: activeTheme === "clean" ? "#0c0c0f" : (baseTheme.darkTokens?.bg || baseTheme.tokens.bg),
    bgSubtle: activeTheme === "clean" ? "#141418" : (baseTheme.darkTokens?.bgSubtle || baseTheme.tokens.bgSubtle),
    text: activeTheme === "clean" ? "#f4f4f6" : (baseTheme.darkTokens?.text || baseTheme.tokens.text),
    border: activeTheme === "clean" ? "#222228" : (baseTheme.darkTokens?.border || baseTheme.tokens.border),
  };

  return (
    <div className="w-full max-w-[500px] mx-auto text-left">
      {/* Device Chrome / Frame (Sleek Dark Hardware) */}
      <div className="rounded-2xl border border-border/80 bg-[#0c0c0f] transition-all duration-200 overflow-hidden shadow-2xl">
        {/* Browser Top Bar with URL and Mode Switcher */}
        <div className="flex items-center justify-between border-b border-border/60 bg-[#121216] px-4 py-2.5">
          {/* Monospace URL Pill */}
          <div className="flex items-center gap-2 text-[11px] font-mono text-theme-text-muted truncate">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shrink-0" />
            <span className="truncate text-foreground/80">linkdeck.app/alex</span>
          </div>

          {/* Mode Switcher Toggle */}
          <div
            role="tablist"
            aria-label="Preview mode selection"
            className="flex items-center rounded-lg border border-border/60 bg-[#0c0c0f] p-0.5 text-[11px]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "bio"}
              onClick={() => setMode("bio")}
              className={`rounded-md px-2.5 py-1 font-medium transition duration-140 focus:outline-none focus-visible:ring-1 focus-visible:ring-foreground ${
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
              className={`rounded-md px-2.5 py-1 font-medium transition duration-140 focus:outline-none focus-visible:ring-1 focus-visible:ring-foreground ${
                mode === "open"
                  ? "bg-foreground text-background"
                  : "text-theme-text-muted hover:text-foreground"
              }`}
            >
              Bento Site
            </button>
          </div>
        </div>

        {/* Live Theme Switcher Bar */}
        <div className="flex items-center justify-between border-b border-border/40 bg-[#0e0e12] px-4 py-1.5 text-[10px] font-mono">
          <span className="text-theme-text-muted uppercase tracking-wider">Theme Preview:</span>
          <div className="flex items-center gap-1.5">
            {[
              { id: "clean", label: "Clean Dark", color: "#f4f4f6" },
              { id: "terminal", label: "Terminal", color: "#22c55e" },
              { id: "editorial", label: "Editorial", color: "#e3dec3" },
              { id: "warm", label: "Warm", color: "#f59e0b" },
            ].map((th) => (
              <button
                key={th.id}
                type="button"
                onClick={() => setActiveTheme(th.id)}
                className={`flex items-center gap-1 rounded px-2 py-0.5 transition duration-140 ${
                  activeTheme === th.id
                    ? "bg-foreground text-background font-medium"
                    : "text-theme-text-muted hover:text-foreground hover:bg-[#18181f]"
                }`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: th.color }}
                />
                <span>{th.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Device Viewport Canvas Styled with Live Dark Theme Tokens */}
        <div
          style={{
            ...getThemeCssVariables(activeTheme),
            backgroundColor: currentThemeTokens.bg,
            color: currentThemeTokens.text,
          }}
          className="p-5 space-y-4 max-h-[500px] overflow-y-auto transition-colors duration-200"
        >
          {/* Profile Header */}
          <div className="flex flex-col items-center text-center">
            <div
              className="relative mb-2.5 flex h-13 w-13 items-center justify-center rounded-full border text-sm font-semibold transition-all duration-140"
              style={{
                borderColor: currentThemeTokens.border,
                backgroundColor: currentThemeTokens.bgSubtle,
                color: currentThemeTokens.text,
              }}
            >
              AR
              <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#0c0c0f] bg-emerald-400" />
            </div>
            <h2
              className="text-lg font-normal tracking-tight"
              style={{
                fontFamily: currentThemeTokens.fontDisplay,
                color: currentThemeTokens.text,
              }}
            >
              Alex Rivera
            </h2>
            <p
              className="mt-0.5 text-xs max-w-[32ch] leading-relaxed opacity-75"
              style={{
                fontFamily: currentThemeTokens.fontSans,
                color: currentThemeTokens.textMuted,
              }}
            >
              Staff Engineer &amp; Designer. Writing on edge runtimes and typographically driven software.
            </p>

            {/* Social Links Row */}
            <div
              className="mt-2.5 flex items-center gap-3 text-xs"
              style={{ color: currentThemeTokens.textMuted }}
            >
              <span className="p-0.5 hover:opacity-100 transition-opacity">
                <Github className="h-3.5 w-3.5" />
              </span>
              <span className="p-0.5 hover:opacity-100 transition-opacity">
                <Twitter className="h-3.5 w-3.5" />
              </span>
              <span className="p-0.5 hover:opacity-100 transition-opacity">
                <Mail className="h-3.5 w-3.5" />
              </span>
              <span className="p-0.5 hover:opacity-100 transition-opacity">
                <Globe className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>

          {/* Mode 1: Pure Bio Links */}
          {mode === "bio" && (
            <div className="space-y-2 pt-1">
              {/* Signature Link Button 1 */}
              <div
                className="group w-full py-3 px-3.5 border transition-all duration-140 flex items-center justify-between cursor-pointer hover:border-foreground/40"
                style={{
                  borderRadius: currentThemeTokens.radius,
                  borderColor: currentThemeTokens.border,
                  backgroundColor: currentThemeTokens.bgSubtle,
                  color: currentThemeTokens.text,
                }}
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <Link2
                    className="h-4 w-4 shrink-0 transition-colors duration-140 mt-0.5 opacity-60 group-hover:opacity-100"
                    style={{ color: currentThemeTokens.accent }}
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-medium truncate">
                      Read Architecture Notes
                    </div>
                    <div
                      className="text-[10px] truncate mt-0.5 opacity-70"
                      style={{ color: currentThemeTokens.textMuted }}
                    >
                      10 essays on distributed state and edge caching
                    </div>
                  </div>
                </div>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-50 group-hover:translate-x-0.5 group-hover:opacity-100 transition-transform duration-140" />
              </div>

              {/* Signature Link Button 2 */}
              <div
                className="group w-full py-3 px-3.5 border transition-all duration-140 flex items-center justify-between cursor-pointer hover:border-foreground/40"
                style={{
                  borderRadius: currentThemeTokens.radius,
                  borderColor: currentThemeTokens.border,
                  backgroundColor: currentThemeTokens.bgSubtle,
                  color: currentThemeTokens.text,
                }}
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <FolderGit2
                    className="h-4 w-4 shrink-0 transition-colors duration-140 mt-0.5 opacity-60 group-hover:opacity-100"
                    style={{ color: currentThemeTokens.accent }}
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-medium truncate">
                      Open Source Tools
                    </div>
                    <div
                      className="text-[10px] truncate mt-0.5 opacity-70"
                      style={{ color: currentThemeTokens.textMuted }}
                    >
                      High-performance TypeScript &amp; Rust utilities
                    </div>
                  </div>
                </div>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-50 group-hover:translate-x-0.5 group-hover:opacity-100 transition-transform duration-140" />
              </div>

              {/* Signature Link Button 3 */}
              <div
                className="group w-full py-3 px-3.5 border transition-all duration-140 flex items-center justify-between cursor-pointer hover:border-foreground/40"
                style={{
                  borderRadius: currentThemeTokens.radius,
                  borderColor: currentThemeTokens.border,
                  backgroundColor: currentThemeTokens.bgSubtle,
                  color: currentThemeTokens.text,
                }}
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <Briefcase
                    className="h-4 w-4 shrink-0 transition-colors duration-140 mt-0.5 opacity-60 group-hover:opacity-100"
                    style={{ color: currentThemeTokens.accent }}
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-medium truncate">
                      Book Advisory Session
                    </div>
                    <div
                      className="text-[10px] truncate mt-0.5 opacity-70"
                      style={{ color: currentThemeTokens.textMuted }}
                    >
                      Advising seed and series-A engineering teams
                    </div>
                  </div>
                </div>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-50 group-hover:translate-x-0.5 group-hover:opacity-100 transition-transform duration-140" />
              </div>
            </div>
          )}

          {/* Mode 2: Expanded Bento Site with Rich Widgets */}
          {mode === "open" && (
            <div className="space-y-2.5 pt-1">
              {/* Bento Grid: Featured Project */}
              <div
                className="border p-3.5 text-left transition-all duration-140"
                style={{
                  borderRadius: currentThemeTokens.radius,
                  borderColor: currentThemeTokens.border,
                  backgroundColor: currentThemeTokens.bgSubtle,
                  color: currentThemeTokens.text,
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="text-[10px] font-mono uppercase tracking-wider opacity-60"
                    style={{ color: currentThemeTokens.textMuted }}
                  >
                    Featured Project
                  </span>
                  <span
                    className="flex items-center gap-1 text-[10px] opacity-75 hover:opacity-100 transition-opacity"
                    style={{ color: currentThemeTokens.accent }}
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
                <h3 className="mt-1 text-xs font-semibold">
                  Hyperdrive Edge Cache
                </h3>
                <p
                  className="mt-0.5 text-[11px] leading-relaxed opacity-75"
                  style={{ color: currentThemeTokens.textMuted }}
                >
                  Sub-10ms PostgreSQL pooling layer designed for Cloudflare Workers runtime.
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {["Workers", "TypeScript", "Prisma"].map((tag) => (
                    <span
                      key={tag}
                      className="border px-1.5 py-0.5 text-[9px] font-mono opacity-80"
                      style={{
                        borderRadius: "4px",
                        borderColor: currentThemeTokens.border,
                        backgroundColor: currentThemeTokens.bg,
                        color: currentThemeTokens.textMuted,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bento Row: 2-Column Audio + Service */}
              <div className="grid grid-cols-2 gap-2.5">
                {/* Micro Bento 1: Now Playing / Media */}
                <div
                  className="border p-2.5 flex flex-col justify-between"
                  style={{
                    borderRadius: currentThemeTokens.radius,
                    borderColor: currentThemeTokens.border,
                    backgroundColor: currentThemeTokens.bgSubtle,
                    color: currentThemeTokens.text,
                  }}
                >
                  <div className="flex items-center gap-1 text-[10px] font-mono opacity-60">
                    <Headphones className="h-3 w-3" />
                    <span>Now Playing</span>
                  </div>
                  <div className="mt-1.5">
                    <div className="text-xs font-medium truncate">Dayvan Cowboy</div>
                    <div
                      className="text-[10px] opacity-60 truncate"
                      style={{ color: currentThemeTokens.textMuted }}
                    >
                      Boards of Canada
                    </div>
                  </div>
                </div>

                {/* Micro Bento 2: Packaged Service */}
                <div
                  className="border p-2.5 flex flex-col justify-between"
                  style={{
                    borderRadius: currentThemeTokens.radius,
                    borderColor: currentThemeTokens.border,
                    backgroundColor: currentThemeTokens.bgSubtle,
                    color: currentThemeTokens.text,
                  }}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="opacity-60">Advisory</span>
                    <span className="font-semibold text-emerald-400">$2,500</span>
                  </div>
                  <div className="mt-1.5 text-xs font-medium">
                    Architecture Audit
                  </div>
                </div>
              </div>

              {/* Bento Card: Interactive Quick Contact Form */}
              <div
                className="border p-3 text-left transition-all duration-140"
                style={{
                  borderRadius: currentThemeTokens.radius,
                  borderColor: currentThemeTokens.border,
                  backgroundColor: currentThemeTokens.bgSubtle,
                  color: currentThemeTokens.text,
                }}
              >
                <div
                  className="text-[10px] font-mono uppercase tracking-wider mb-1.5 opacity-60"
                  style={{ color: currentThemeTokens.textMuted }}
                >
                  Direct Client Inquiry
                </div>
                {formSent ? (
                  <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-2 text-xs text-emerald-400">
                    <Check className="h-3.5 w-3.5 shrink-0" />
                    <span>Message received. Alex will respond via email.</span>
                  </div>
                ) : (
                  <form onSubmit={handleSendMessage} className="space-y-1.5">
                    <input
                      type="text"
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      placeholder="Ask about consulting, speaking, or code..."
                      className="w-full border px-2.5 py-1.5 text-xs placeholder:opacity-50 focus:outline-none transition-colors"
                      style={{
                        borderRadius: "6px",
                        borderColor: currentThemeTokens.border,
                        backgroundColor: currentThemeTokens.bg,
                        color: currentThemeTokens.text,
                      }}
                    />
                    <button
                      type="submit"
                      className="inline-flex h-6.5 items-center justify-center gap-1.5 px-3 text-[11px] font-medium transition duration-140"
                      style={{
                        borderRadius: "6px",
                        backgroundColor: currentThemeTokens.text,
                        color: currentThemeTokens.bg,
                      }}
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
          <div
            className="pt-2 text-center border-t text-[10px] font-mono opacity-50"
            style={{
              borderColor: currentThemeTokens.border,
              color: currentThemeTokens.textMuted,
            }}
          >
            Powered by Linkdeck · Sub-10ms Edge Response
          </div>
        </div>
      </div>

      {/* Hint under Frame */}
      <div className="mt-2.5 flex items-center justify-center gap-1.5 text-xs text-theme-text-muted">
        <Sparkles className="h-3.5 w-3.5 text-foreground/70" />
        <span>
          Toggle between <strong className="font-medium text-foreground">Bio Mode</strong> and{" "}
          <strong className="font-medium text-foreground">Bento Site</strong>, or test themes live above.
        </span>
      </div>
    </div>
  );
}
