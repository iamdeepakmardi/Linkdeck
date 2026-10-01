import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  FolderGit2,
  Globe,
  Layers,
  Link2,
  Lock,
  Mail,
  MessageSquare,
  Palette,
  Shield,
  Sparkles,
  Zap,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { LandingNav } from "@/components/marketing/landing-nav";
import { HeroInteractiveDemo } from "@/components/marketing/hero-interactive-demo";
import { ThemeExplorer } from "@/components/marketing/theme-explorer";
import { ClaimHandleForm } from "@/components/marketing/claim-handle-form";

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground noise-bg selection:bg-foreground selection:text-background">
      <LandingNav user={user ? { id: user.id } : null} />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <section className="mx-auto flex flex-col items-center justify-center px-6 pt-16 pb-20 text-center max-w-5xl">
          {/* Eyebrow */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-theme-bg-subtle px-3 py-1 text-[11px] font-mono uppercase tracking-[0.12em] text-theme-text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>Widget-Powered Link in Bio</span>
          </div>

          {/* Headline in Instrument Serif (88px desktop / 48px mobile) */}
          <h1 className="text-display max-w-[14ch] text-foreground">
            Start with a link.
            <br />
            Leave with a website.
          </h1>

          {/* Subheadline (max 20 words) */}
          <p className="mt-6 text-lg sm:text-xl leading-[1.55] text-theme-text-muted max-w-[50ch]">
            The minimalist link-in-bio built for creators and engineers who outgrew single-column lists. Edge-fast, zero trackers, fully customizable.
          </p>

          {/* Action Row */}
          <div className="mt-8 w-full max-w-md">
            <ClaimHandleForm />
            <div className="mt-3 text-center">
              <Link
                href="/deepakmardi22"
                className="text-xs font-normal text-theme-text-muted hover:text-foreground hover:underline transition-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 rounded-sm"
              >
                See an authentic live page →
              </Link>
            </div>
          </div>

          {/* Product Preview: Interactive Live Canvas Demo */}
          <div className="mt-14 w-full flex justify-center">
            <HeroInteractiveDemo />
          </div>
        </section>

        {/* 2. Edge Architecture & Metrics Bar */}
        <section className="border-t border-border/60 bg-theme-bg-subtle/30 py-10 px-6">
          <div className="mx-auto max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-8 text-left md:text-center">
            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-mono font-normal text-foreground">
                &lt; 10ms
              </div>
              <div className="text-xs text-theme-text-muted">
                Global edge response time on Cloudflare Workers
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-mono font-normal text-foreground">
                15 Widgets
              </div>
              <div className="text-xs text-theme-text-muted">
                Links, projects, galleries, forms, and services
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-mono font-normal text-foreground">
                0 Trackers
              </div>
              <div className="text-xs text-theme-text-muted">
                Zero tracking cookies with rotating daily visitor hashes
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-mono font-normal text-foreground">
                8 Themes
              </div>
              <div className="text-xs text-theme-text-muted">
                Handcrafted typography and palette design systems
              </div>
            </div>
          </div>
        </section>

        {/* 3. "From links to a website": The Progression Journey */}
        <section id="progression" className="border-t border-border/60 py-28 px-6">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="text-h1 max-w-[24ch] mx-auto text-foreground">
              From links to a website.
            </h2>
            <p className="mt-4 text-base text-theme-text-muted max-w-[54ch] mx-auto leading-relaxed">
              Start with a clean list of links. When your work grows, expand with projects, media, and contact forms without ever changing your URL.
            </p>

            {/* 3 Progressive Journey Steps */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              {/* Step 1: The Curated Bio */}
              <div className="rounded-xl border border-border bg-theme-bg-subtle/30 p-6 flex flex-col justify-between space-y-6 transition-fast hover:border-foreground/30">
                <div className="space-y-3">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-theme-text-muted">
                    01. Curated Bio
                  </span>
                  <h3 className="text-lg font-medium text-foreground">
                    Your Core Profiles
                  </h3>
                  <p className="text-sm text-theme-text-muted leading-relaxed">
                    Clean avatar, biography, social links, and signature link buttons with tactile hover feedback and zero ads.
                  </p>
                </div>

                {/* Mini Visual Preview */}
                <div className="rounded-lg border border-border bg-background p-3 space-y-2">
                  <div className="flex items-center justify-between text-xs font-medium text-foreground">
                    <span>Technical Essays</span>
                    <span className="text-theme-text-muted">→</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-medium text-foreground">
                    <span>GitHub Repositories</span>
                    <span className="text-theme-text-muted">→</span>
                  </div>
                </div>
              </div>

              {/* Step 2: Projects & Work */}
              <div className="rounded-xl border border-border bg-theme-bg-subtle/30 p-6 flex flex-col justify-between space-y-6 transition-fast hover:border-foreground/30">
                <div className="space-y-3">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-theme-text-muted">
                    02. Showcase Work
                  </span>
                  <h3 className="text-lg font-medium text-foreground">
                    Projects &amp; Media
                  </h3>
                  <p className="text-sm text-theme-text-muted leading-relaxed">
                    Add project cards with tech tags, image galleries, and embedded media without writing a single line of code.
                  </p>
                </div>

                {/* Mini Visual Preview */}
                <div className="rounded-lg border border-border bg-background p-3 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-medium text-foreground">
                    <span>OpenNext Cloudflare</span>
                    <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400">active</span>
                  </div>
                  <div className="text-[11px] text-theme-text-muted">
                    Edge SSR runtime with sub-10ms latency.
                  </div>
                  <div className="flex gap-1 pt-1">
                    <span className="text-[9px] font-mono px-1 py-0.5 rounded border border-border text-theme-text-muted">
                      React 19
                    </span>
                    <span className="text-[9px] font-mono px-1 py-0.5 rounded border border-border text-theme-text-muted">
                      Edge
                    </span>
                  </div>
                </div>
              </div>

              {/* Step 3: Direct Client Inquiries */}
              <div className="rounded-xl border border-border bg-theme-bg-subtle/30 p-6 flex flex-col justify-between space-y-6 transition-fast hover:border-foreground/30">
                <div className="space-y-3">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-theme-text-muted">
                    03. Direct Conversion
                  </span>
                  <h3 className="text-lg font-medium text-foreground">
                    Services &amp; Forms
                  </h3>
                  <p className="text-sm text-theme-text-muted leading-relaxed">
                    Offer packaged services and receive inquiries through spam-protected contact forms stored in your dashboard.
                  </p>
                </div>

                {/* Mini Visual Preview */}
                <div className="rounded-lg border border-border bg-background p-3 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-medium text-foreground">
                    <span>Direct Inquiries</span>
                    <span className="text-[10px] font-mono text-theme-text-muted">inbox</span>
                  </div>
                  <div className="text-[11px] text-theme-text-muted truncate">
                    &quot;Interested in an architecture audit...&quot;
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. 15-Widget Architecture Showcase */}
        <section id="widgets" className="border-t border-border/60 py-28 px-6 bg-theme-bg-subtle/20">
          <div className="mx-auto max-w-5xl">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-h1 text-foreground">
                15 modular widgets. Infinite layouts.
              </h2>
              <p className="mt-4 text-base text-theme-text-muted leading-relaxed">
                Every widget is strictly typed with Zod, sanitized against XSS, and server-rendered with zero hydration bloat.
              </p>
            </div>

            {/* Widget Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
              {/* Widget Category 1: Navigation & Links */}
              <div className="rounded-xl border border-border bg-background p-5 space-y-4">
                <div className="flex items-center gap-2 text-theme-text-muted">
                  <Link2 className="h-4 w-4" />
                  <span className="text-xs font-mono uppercase tracking-wider">
                    Navigation
                  </span>
                </div>
                <h3 className="text-base font-medium text-foreground">
                  Links &amp; Socials
                </h3>
                <p className="text-xs text-theme-text-muted leading-relaxed">
                  Signature Link Buttons with tactile hover slide, multi-link groups, and customizable social handle rows.
                </p>
                <div className="space-y-1.5 pt-2">
                  <div className="rounded-md border border-border bg-theme-bg-subtle/50 px-2.5 py-1.5 text-xs text-foreground flex items-center justify-between">
                    <span>Link Button</span>
                    <span className="text-[10px] font-mono text-theme-text-muted">signature</span>
                  </div>
                  <div className="rounded-md border border-border bg-theme-bg-subtle/50 px-2.5 py-1.5 text-xs text-foreground flex items-center justify-between">
                    <span>Link Group</span>
                    <span className="text-[10px] font-mono text-theme-text-muted">grid</span>
                  </div>
                  <div className="rounded-md border border-border bg-theme-bg-subtle/50 px-2.5 py-1.5 text-xs text-foreground flex items-center justify-between">
                    <span>Social Links</span>
                    <span className="text-[10px] font-mono text-theme-text-muted">row</span>
                  </div>
                </div>
              </div>

              {/* Widget Category 2: Narrative & Structure */}
              <div className="rounded-xl border border-border bg-background p-5 space-y-4">
                <div className="flex items-center gap-2 text-theme-text-muted">
                  <Layers className="h-4 w-4" />
                  <span className="text-xs font-mono uppercase tracking-wider">
                    Narrative
                  </span>
                </div>
                <h3 className="text-base font-medium text-foreground">
                  Text &amp; Spacing
                </h3>
                <p className="text-xs text-theme-text-muted leading-relaxed">
                  Profile headers with status indicators, rich markdown text blocks, hairlines, and structured vertical rhythm.
                </p>
                <div className="space-y-1.5 pt-2">
                  <div className="rounded-md border border-border bg-theme-bg-subtle/50 px-2.5 py-1.5 text-xs text-foreground flex items-center justify-between">
                    <span>Profile Header</span>
                    <span className="text-[10px] font-mono text-theme-text-muted">avatar</span>
                  </div>
                  <div className="rounded-md border border-border bg-theme-bg-subtle/50 px-2.5 py-1.5 text-xs text-foreground flex items-center justify-between">
                    <span>Markdown Text</span>
                    <span className="text-[10px] font-mono text-theme-text-muted">body</span>
                  </div>
                  <div className="rounded-md border border-border bg-theme-bg-subtle/50 px-2.5 py-1.5 text-xs text-foreground flex items-center justify-between">
                    <span>Dividers &amp; Spacers</span>
                    <span className="text-[10px] font-mono text-theme-text-muted">rhythm</span>
                  </div>
                </div>
              </div>

              {/* Widget Category 3: Media & Showcase */}
              <div className="rounded-xl border border-border bg-background p-5 space-y-4">
                <div className="flex items-center gap-2 text-theme-text-muted">
                  <FolderGit2 className="h-4 w-4" />
                  <span className="text-xs font-mono uppercase tracking-wider">
                    Showcase
                  </span>
                </div>
                <h3 className="text-base font-medium text-foreground">
                  Projects &amp; Media
                </h3>
                <p className="text-xs text-theme-text-muted leading-relaxed">
                  Project cards with code tags, responsive image galleries, native video players, and sandboxed media embeds.
                </p>
                <div className="space-y-1.5 pt-2">
                  <div className="rounded-md border border-border bg-theme-bg-subtle/50 px-2.5 py-1.5 text-xs text-foreground flex items-center justify-between">
                    <span>Project Card</span>
                    <span className="text-[10px] font-mono text-theme-text-muted">tags</span>
                  </div>
                  <div className="rounded-md border border-border bg-theme-bg-subtle/50 px-2.5 py-1.5 text-xs text-foreground flex items-center justify-between">
                    <span>Image Gallery</span>
                    <span className="text-[10px] font-mono text-theme-text-muted">grid</span>
                  </div>
                  <div className="rounded-md border border-border bg-theme-bg-subtle/50 px-2.5 py-1.5 text-xs text-foreground flex items-center justify-between">
                    <span>Custom Embed</span>
                    <span className="text-[10px] font-mono text-theme-text-muted">sandbox</span>
                  </div>
                </div>
              </div>

              {/* Widget Category 4: Conversion & Contact */}
              <div className="rounded-xl border border-border bg-background p-5 space-y-4">
                <div className="flex items-center gap-2 text-theme-text-muted">
                  <MessageSquare className="h-4 w-4" />
                  <span className="text-xs font-mono uppercase tracking-wider">
                    Conversion
                  </span>
                </div>
                <h3 className="text-base font-medium text-foreground">
                  Forms &amp; Services
                </h3>
                <p className="text-xs text-theme-text-muted leading-relaxed">
                  Packaged service pricing cards, client testimonial quotes, and spam-protected contact forms with direct inbox.
                </p>
                <div className="space-y-1.5 pt-2">
                  <div className="rounded-md border border-border bg-theme-bg-subtle/50 px-2.5 py-1.5 text-xs text-foreground flex items-center justify-between">
                    <span>Contact Form</span>
                    <span className="text-[10px] font-mono text-theme-text-muted">turnstile</span>
                  </div>
                  <div className="rounded-md border border-border bg-theme-bg-subtle/50 px-2.5 py-1.5 text-xs text-foreground flex items-center justify-between">
                    <span>Services Grid</span>
                    <span className="text-[10px] font-mono text-theme-text-muted">pricing</span>
                  </div>
                  <div className="rounded-md border border-border bg-theme-bg-subtle/50 px-2.5 py-1.5 text-xs text-foreground flex items-center justify-between">
                    <span>Testimonials</span>
                    <span className="text-[10px] font-mono text-theme-text-muted">quotes</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. 8 Themes. One Editor */}
        <section id="themes" className="border-t border-border/60 py-28 px-6">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="text-h1 text-foreground mb-4">
              8 themes. Zero CSS configuration.
            </h2>
            <p className="text-base text-theme-text-muted mb-16 max-w-[50ch] mx-auto leading-relaxed">
              Every theme is engineered with bespoke typography, radii, borders, and tactile rhythm. Test any theme below in real time.
            </p>

            {/* Interactive Theme Explorer */}
            <ThemeExplorer />
          </div>
        </section>

        {/* 6. Edge Architecture & Privacy */}
        <section id="edge" className="border-t border-border/60 py-28 px-6 bg-theme-bg-subtle/20">
          <div className="mx-auto max-w-5xl">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-h1 text-foreground">
                Engineered for the edge.
              </h2>
              <p className="mt-4 text-base text-theme-text-muted leading-relaxed">
                Serverless Cloudflare Workers execution. Sub-10ms response time. Zero cold starts.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              {/* Feature 1 */}
              <div className="rounded-xl border border-border bg-background p-6 space-y-3">
                <div className="h-10 w-10 rounded-lg border border-border bg-theme-bg-subtle flex items-center justify-center">
                  <Zap className="h-5 w-5 text-foreground stroke-[1.5]" />
                </div>
                <h3 className="text-base font-medium text-foreground">
                  Cloudflare Workers Native
                </h3>
                <p className="text-sm text-theme-text-muted leading-relaxed">
                  React Server Components cached across Cloudflare&apos;s global network. Publishing triggers an instant, URL-scoped cache purge.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="rounded-xl border border-border bg-background p-6 space-y-3">
                <div className="h-10 w-10 rounded-lg border border-border bg-theme-bg-subtle flex items-center justify-center">
                  <Shield className="h-5 w-5 text-foreground stroke-[1.5]" />
                </div>
                <h3 className="text-base font-medium text-foreground">
                  Privacy by Design
                </h3>
                <p className="text-sm text-theme-text-muted leading-relaxed">
                  No tracking cookies, no fingerprinting. Visitor metrics are aggregated via rotating daily SHA-256 hashes honoring DNT and Sec-GPC.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="rounded-xl border border-border bg-background p-6 space-y-3">
                <div className="h-10 w-10 rounded-lg border border-border bg-theme-bg-subtle flex items-center justify-center">
                  <Lock className="h-5 w-5 text-foreground stroke-[1.5]" />
                </div>
                <h3 className="text-base font-medium text-foreground">
                  Spam-Shielded Forms
                </h3>
                <p className="text-sm text-theme-text-muted leading-relaxed">
                  Honeypot fields and Cloudflare Turnstile bot verification ensure only genuine messages reach your dashboard inbox.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Comparison Table: Linkdeck vs Legacy Link Trees */}
        <section className="border-t border-border/60 py-28 px-6">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-h1 text-foreground mb-4">
              Built for craft, not ads.
            </h2>
            <p className="text-base text-theme-text-muted mb-16 max-w-[50ch] mx-auto leading-relaxed">
              Why engineers and designers leave traditional link aggregators for Linkdeck.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border text-xs font-mono uppercase tracking-wider text-theme-text-muted">
                    <th className="py-4 pr-6 font-semibold">Capability</th>
                    <th className="py-4 px-6 font-semibold text-foreground">Linkdeck</th>
                    <th className="py-4 pl-6 font-semibold">Traditional Link Tools</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60 text-sm">
                  <tr>
                    <td className="py-4 pr-6 font-medium text-foreground">Global Response Latency</td>
                    <td className="py-4 px-6 font-mono text-emerald-600 dark:text-emerald-400">&lt; 10ms (Cloudflare Edge)</td>
                    <td className="py-4 pl-6 text-theme-text-muted">350ms to 1.2s (Origin servers)</td>
                  </tr>
                  <tr>
                    <td className="py-4 pr-6 font-medium text-foreground">Content Capabilities</td>
                    <td className="py-4 px-6 text-foreground">15 widgets (Projects, Galleries, Forms)</td>
                    <td className="py-4 pl-6 text-theme-text-muted">Single-column button list only</td>
                  </tr>
                  <tr>
                    <td className="py-4 pr-6 font-medium text-foreground">Visitor Privacy</td>
                    <td className="py-4 px-6 text-foreground">Zero tracking cookies, daily hash</td>
                    <td className="py-4 pl-6 text-theme-text-muted">Third-party tracking pixels and ads</td>
                  </tr>
                  <tr>
                    <td className="py-4 pr-6 font-medium text-foreground">Visual Identity</td>
                    <td className="py-4 px-6 text-foreground">8 curated editorial design systems</td>
                    <td className="py-4 pl-6 text-theme-text-muted">Generic colorful templates</td>
                  </tr>
                  <tr>
                    <td className="py-4 pr-6 font-medium text-foreground">Growth Path</td>
                    <td className="py-4 px-6 text-foreground">Expands seamlessly into personal website</td>
                    <td className="py-4 pl-6 text-theme-text-muted">Forces rebuild on Framer or Webflow</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 8. Final Call to Action */}
        <section className="border-t border-border/60 py-28 px-6 bg-theme-bg-subtle/30 text-center">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-display max-w-[14ch] mx-auto text-foreground">
              Claim your Linkdeck today.
            </h2>
            <p className="mt-4 text-base text-theme-text-muted max-w-[44ch] mx-auto leading-relaxed">
              Set up your profile in under two minutes. Free to start, deployed worldwide on Cloudflare Workers.
            </p>

            <div className="mt-8 max-w-md mx-auto">
              <ClaimHandleForm />
            </div>
          </div>
        </section>
      </main>

      {/* 9. Editorial Footer */}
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

          {/* Right: Navigation links */}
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

        {/* Bottom row */}
        <div className="mx-auto max-w-5xl mt-8 pt-6 border-t border-border/40 text-center text-xs text-theme-text-muted">
          &copy; 2026 Linkdeck. Edge-native link-in-bio platform.
        </div>
      </footer>
    </div>
  );
}
