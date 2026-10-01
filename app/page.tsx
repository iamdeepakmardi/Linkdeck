import Link from "next/link";
import { ArrowRight, Layers, Sparkles, Shield, Zap } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-border/40 bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <div className="flex items-center gap-2 font-bold tracking-tight text-lg">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-foreground text-background text-xs font-mono">
              LD
            </span>
            Linkdeck
          </div>
          <nav className="flex items-center gap-4">
            {user ? (
              <Link
                href="/dashboard"
                className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-90 transition-opacity"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-90 transition-opacity"
                >
                  Get Started
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-4xl px-6 py-24 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-theme-bg-subtle px-3 py-1 text-xs font-medium text-theme-text-muted mb-8">
            <Sparkles className="h-3.5 w-3.5 text-foreground" />
            <span>Start with links. Grow into a website.</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-foreground max-w-3xl mx-auto leading-[1.1]">
            One page, one URL, one theme, one editor.
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-theme-text-muted max-w-2xl mx-auto leading-relaxed">
            Move seamlessly from a simple link-in-bio to a full personal portfolio, showcase, or client landing page without losing your audience or links.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-lg bg-foreground px-6 py-3 text-sm font-medium text-background hover:opacity-90 transition"
                >
                  Open Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/${(user.user_metadata?.username as string | undefined) ?? "dashboard"}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-medium text-foreground hover:bg-theme-bg-subtle transition"
                >
                  View your page
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 rounded-lg bg-foreground px-6 py-3 text-sm font-medium text-background hover:opacity-90 transition"
                >
                  Claim your Linkdeck
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-medium text-foreground hover:bg-theme-bg-subtle transition"
                >
                  Sign In
                </Link>
              </>
            )}
          </div>
        </section>

        <section className="border-t border-border/40 bg-theme-bg-subtle/50 py-16">
          <div className="mx-auto max-w-5xl px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-xl border border-border bg-background p-6">
              <div className="h-10 w-10 rounded-lg bg-theme-bg-subtle flex items-center justify-center mb-4">
                <Layers className="h-5 w-5 text-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">Modular Widgets</h3>
              <p className="text-sm text-theme-text-muted">
                From simple links and social rows to rich project cards, video embeds, and testimonials.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-background p-6">
              <div className="h-10 w-10 rounded-lg bg-theme-bg-subtle flex items-center justify-center mb-4">
                <Zap className="h-5 w-5 text-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">Cloudflare Edge Fast</h3>
              <p className="text-sm text-theme-text-muted">
                Zero cold-start delay. Edge-cached public pages serve in milliseconds worldwide.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-background p-6">
              <div className="h-10 w-10 rounded-lg bg-theme-bg-subtle flex items-center justify-center mb-4">
                <Shield className="h-5 w-5 text-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">Privacy & Security</h3>
              <p className="text-sm text-theme-text-muted">
                Server-side Zod validation, sanitization, CSRF protection, and privacy-conscious analytics.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 text-center text-xs text-theme-text-muted">
        © {new Date().getFullYear()} Linkdeck. Built for developers and creators.
      </footer>
    </div>
  );
}
