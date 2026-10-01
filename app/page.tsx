import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { LandingNav } from "@/components/marketing/landing-nav";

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
      </main>

      <footer className="border-t border-border py-8 text-center text-xs text-theme-text-muted">
        © 2026 Linkdeck
      </footer>
    </div>
  );
}

