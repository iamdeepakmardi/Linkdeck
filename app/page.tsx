import Link from "next/link";
import { ArrowRight, Layers, Shield, Zap } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { LandingNav } from "@/components/marketing/landing-nav";
import { SHIPPED_THEMES } from "@/modules/themes/tokens";
import { ThemeMiniPreview } from "@/components/themes/theme-mini-preview";

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const primaryHref = user ? "/dashboard" : "/register";
  const primaryText = user ? "Go to Dashboard" : "Claim your Linkdeck";

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground noise-bg selection:bg-foreground selection:text-background">
      <LandingNav user={user ? { id: user.id } : null} />

      <main className="flex-1">
        {/* 1b. Hero Section (~90vh desktop target) */}
        <section className="mx-auto flex min-h-[calc(90vh-56px)] max-w-5xl flex-col items-center justify-center px-6 pt-16 pb-20 text-center">
          {/* Headline in Instrument Serif (88px desktop / 48px mobile, weight 400, -0.03em tracking) */}
          <h1 className="text-display max-w-[12ch] text-foreground">
            Start with a link. Leave with a website.
          </h1>

          {/* Subheadline (18px / 1.55, muted, max 52ch, 24px below) */}
          <p className="mt-6 text-lg sm:text-xl leading-[1.55] text-theme-text-muted max-w-[52ch]">
            The minimalist link-in-bio built for creators and engineers who outgrew single-column lists. Edge-fast, privacy-first, fully customizable.
          </p>

          {/* CTA Row: one primary action + live page secondary */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            <Link
              href={primaryHref}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-foreground px-6 text-sm font-medium text-background hover:opacity-85 transition-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
            >
              <span>{primaryText}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/deepakmardi22"
              className="text-sm font-normal text-theme-text-muted hover:text-foreground hover:underline transition-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 rounded-sm"
            >
              See a live page →
            </Link>
          </div>

          {/* Product Preview — Real iframe of /deepakmardi22 scaled 0.6 in rounded 440px border container */}
          <div className="mt-14 w-full flex justify-center">
            <div className="relative h-[480px] w-full max-w-[440px] overflow-hidden rounded-2xl border border-border bg-background transition-fast">
              {/* Monospace URL Pill */}
              <div className="flex h-9 items-center justify-between border-b border-border bg-theme-bg-subtle/80 px-4 text-[11px] font-mono text-theme-text-muted">
                <span className="truncate">linkdeck.dev/deepakmardi22</span>
                <span className="flex items-center gap-1.5 text-[10px] text-emerald-600 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  live
                </span>
              </div>

              {/* Scaled Real Iframe */}
              <div className="relative h-[calc(480px-36px)] w-full overflow-hidden bg-background">
                <iframe
                  src="/deepakmardi22"
                  title="Live preview of Deepak Mardi Linkdeck"
                  tabIndex={-1}
                  aria-label="Interactive live preview of Deepak Mardi page"
                  className="absolute top-0 left-0 border-0 pointer-events-none select-none"
                  style={{
                    width: "166.666%",
                    height: "166.666%",
                    transform: "scale(0.6)",
                    transformOrigin: "top left",
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 1c. "From links to a website" — Bio→Open story (120px vertical padding) */}
        <section className="border-t border-border/60 py-[120px] px-6">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="text-h1 max-w-[24ch] mx-auto text-foreground">
              From links to a website.
            </h2>

            {/* Side-by-Side Transformation Mocks */}
            <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
              {/* Left: Bio-mode mock */}
              <div className="w-full max-w-[260px] rounded-xl border border-border bg-theme-bg-subtle/40 p-5 text-left transition-fast">
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="h-9 w-9 rounded-full bg-theme-bg-subtle border border-border flex items-center justify-center text-xs font-semibold">
                    DM
                  </div>
                  <div>
                    <div className="text-xs font-medium text-foreground">Deepak Mardi</div>
                    <div className="text-[10px] text-theme-text-muted">Bio Mode</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between rounded-md border border-border bg-background px-3 py-2 text-[11px] text-foreground">
                    <span>Latest Essays</span>
                    <span className="text-[10px] text-theme-text-muted">→</span>
                  </div>
                  <div className="flex items-center justify-between rounded-md border border-border bg-background px-3 py-2 text-[11px] text-foreground">
                    <span>GitHub Repositories</span>
                    <span className="text-[10px] text-theme-text-muted">→</span>
                  </div>
                  <div className="flex items-center justify-between rounded-md border border-border bg-background px-3 py-2 text-[11px] text-foreground">
                    <span>Selected Client Work</span>
                    <span className="text-[10px] text-theme-text-muted">→</span>
                  </div>
                </div>
              </div>

              {/* Between: Arrow at 24px muted, vertically centered */}
              <div className="text-2xl text-theme-text-muted font-light select-none transform md:rotate-0 rotate-90" aria-hidden="true">
                →
              </div>

              {/* Right: Open-Page mock */}
              <div className="w-full max-w-[320px] rounded-xl border border-border bg-theme-bg-subtle/40 p-5 text-left transition-fast space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-full bg-theme-bg-subtle border border-border flex items-center justify-center text-xs font-semibold">
                    DM
                  </div>
                  <div>
                    <div className="text-xs font-medium text-foreground">Deepak Mardi</div>
                    <div className="text-[10px] text-theme-text-muted">Open Page</div>
                  </div>
                </div>

                {/* Project card mini */}
                <div className="rounded-lg border border-border bg-background p-3 text-[11px] space-y-1">
                  <div className="font-medium text-foreground">Next.js Edge Architecture</div>
                  <div className="text-[10px] text-theme-text-muted">Cloudflare Workers runtime with zero-cold-start performance.</div>
                </div>

                {/* Gallery row mini */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-12 rounded border border-border bg-theme-bg-subtle/80 flex items-center justify-center text-[9px] text-theme-text-muted">
                    Gallery 1
                  </div>
                  <div className="h-12 rounded border border-border bg-theme-bg-subtle/80 flex items-center justify-center text-[9px] text-theme-text-muted">
                    Gallery 2
                  </div>
                </div>

                {/* Contact form mini */}
                <div className="rounded border border-border bg-background p-2 text-[10px] text-theme-text-muted">
                  <span>Send a message directly...</span>
                </div>
              </div>
            </div>

            <p className="mt-12 text-base text-theme-text-muted max-w-[60ch] mx-auto leading-relaxed">
              Start with a minimal list of links. When your work expands, add projects, media, and contact forms without ever changing your URL or losing followers.
            </p>
          </div>
        </section>

        {/* 1d. "8 themes. One editor." */}
        <section className="border-t border-border/60 py-24 px-6 bg-theme-bg-subtle/30">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="text-h1 text-foreground mb-4">
              8 themes. One editor.
            </h2>
            <p className="text-sm text-theme-text-muted mb-16 max-w-[50ch] mx-auto">
              Every theme is engineered with bespoke typography, radii, borders, and tactile rhythm.
            </p>

            {/* 4×2 grid (desktop) of 8 mini-page previews */}
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center">
              {Object.values(SHIPPED_THEMES).map((theme) => (
                <ThemeMiniPreview key={theme.id} theme={theme} />
              ))}
            </div>

            <p className="mt-12 text-sm text-theme-text-muted">
              Switch themes anytime with instant real-time canvas updates.
            </p>
          </div>
        </section>

        {/* 1e. Feature column (NOT cards — single column, max-width 640px, centered, 64px gaps) */}
        <section className="border-t border-border/60 py-28 px-6">
          <div className="mx-auto max-w-[640px] space-y-16">
            {/* Item 1 */}
            <div className="flex items-start gap-5">
              <div className="h-10 w-10 shrink-0 rounded-lg border border-border bg-theme-bg-subtle flex items-center justify-center">
                <Layers className="h-5 w-5 text-foreground stroke-[1.5]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-medium text-foreground">
                  Modular widgets.
                </h3>
                <p className="text-[15px] leading-relaxed text-theme-text-muted max-w-[60ch]">
                  Start with links. Add projects, galleries, testimonials, and forms when you&apos;re ready.
                </p>
              </div>
            </div>

            {/* Item 2 */}
            <div className="flex items-start gap-5">
              <div className="h-10 w-10 shrink-0 rounded-lg border border-border bg-theme-bg-subtle flex items-center justify-center">
                <Zap className="h-5 w-5 text-foreground stroke-[1.5]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-medium text-foreground">
                  Edge-fast.
                </h3>
                <p className="text-[15px] leading-relaxed text-theme-text-muted max-w-[60ch]">
                  Server-rendered on Cloudflare&apos;s edge. Pages load in milliseconds, worldwide.
                </p>
              </div>
            </div>

            {/* Item 3 */}
            <div className="flex items-start gap-5">
              <div className="h-10 w-10 shrink-0 rounded-lg border border-border bg-theme-bg-subtle flex items-center justify-center">
                <Shield className="h-5 w-5 text-foreground stroke-[1.5]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-medium text-foreground">
                  Private by default.
                </h3>
                <p className="text-[15px] leading-relaxed text-theme-text-muted max-w-[60ch]">
                  No trackers, no fingerprinting. Just the analytics you actually need.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 1f. Editorial Footer (64px top, 32px bottom) */}
      <footer className="border-t border-border pt-16 pb-8 px-6 bg-background">
        <div className="mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Left: Geometric logo mark + wordmark */}
          <div className="flex items-center gap-2 text-theme-text-muted">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="11" height="11" rx="1.5" />
              <rect x="10" y="10" width="11" height="11" rx="1.5" />
            </svg>
            <span className="text-sm font-medium tracking-tight text-foreground">
              Linkdeck
            </span>
          </div>

          {/* Right: Three links */}
          <nav className="flex items-center gap-6 text-sm text-theme-text-muted">
            <Link href="/login" className="hover:text-foreground transition-fast">
              Sign in
            </Link>
            <Link href="/deepakmardi22" className="hover:text-foreground transition-fast">
              Example page
            </Link>
            <a
              href="https://github.com/belikedeep/Linkdeck"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-fast"
            >
              GitHub
            </a>
          </nav>
        </div>

        {/* Bottom row: 12px muted, © 2026 Linkdeck */}
        <div className="mx-auto max-w-5xl mt-8 pt-6 border-t border-border/40 text-center text-xs text-theme-text-muted">
          © 2026 Linkdeck
        </div>
      </footer>
    </div>
  );
}

