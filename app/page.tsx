import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Code2,
  Coffee,
  CreditCard,
  ExternalLink,
  Flame,
  Github,
  Globe2,
  Heart,
  Layers,
  Link2,
  MessageSquare,
  Music2,
  Package,
  Palette,
  Radio,
  Shield,
  ShoppingBag,
  Sparkles,
  Star,
  Terminal,
  TrendingUp,
  Users,
  Video,
  XCircle,
  Zap,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { LandingNav } from "@/components/marketing/landing-nav";
import { InteractiveHeroPhone } from "@/components/marketing/interactive-hero-phone";
import { InfiniteMarquee } from "@/components/marketing/infinite-marquee";
import { InteractiveBentoGrid } from "@/components/marketing/interactive-bento-grid";
import { CraftTabsShowcase } from "@/components/marketing/craft-tabs-showcase";
import { ThemeExplorer } from "@/components/marketing/theme-explorer";
import { InteractiveFaq } from "@/components/marketing/interactive-faq";
import { ClaimHandleForm } from "@/components/marketing/claim-handle-form";

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="relative min-h-screen flex flex-col bg-[#FAF8F5] text-black font-sans neo-grid overflow-x-hidden selection:bg-[#FFE600] selection:text-black">
      {/* Navigation */}
      <LandingNav user={user ? { id: user.id } : null} />

      <main className="flex-1 relative z-10">
        {/* 1. High-Impact Neo-Brutalist Hero Section */}
        <section className="relative mx-auto flex flex-col items-center justify-center px-4 sm:px-6 pt-12 sm:pt-16 pb-16 text-center max-w-5xl">
          {/* Eyebrow Sticker Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-xl border-2 border-black bg-[#A6FAE2] px-4 py-1.5 text-xs font-black uppercase tracking-wider text-black shadow-[3px_3px_0px_0px_#000000] -rotate-1 hover:rotate-0 transition-transform duration-140 cursor-default select-none">
            <Sparkles className="h-4 w-4 stroke-[3]" />
            <span>THE MODULAR LINK-IN-BIO · ZERO ADS</span>
          </div>

          {/* Punchy Neo-Brutalist Headline with Highlight Block */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-black leading-[0.98] max-w-[15ch]">
            Start with a link.
            <br />
            <span className="inline-block mt-3 bg-[#FFE600] border-3 sm:border-4 border-black px-4 sm:px-6 py-1 rounded-2xl shadow-[6px_6px_0px_0px_#000000] rotate-1">
              Leave with a website.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="mt-6 text-base sm:text-lg md:text-xl font-medium text-black/80 max-w-[50ch] leading-relaxed mx-auto">
            The modular, edge-fast link in bio for developers, designers, and creators who outgrew single-column lists. Zero ads. Zero tracking cookies. 100% yours.
          </p>

          {/* Interactive Handle Claim Form */}
          <div className="mt-8 w-full max-w-lg">
            <ClaimHandleForm />
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs font-mono font-black text-black">
              <span className="flex items-center gap-1.5 bg-white border-2 border-black rounded-lg px-2.5 py-1 shadow-[2px_2px_0px_0px_#000000]">
                <span className="h-2 w-2 rounded-full bg-[#10B981] border border-black" />
                <span>FREE FOREVER</span>
              </span>
              <span className="flex items-center gap-1.5 bg-white border-2 border-black rounded-lg px-2.5 py-1 shadow-[2px_2px_0px_0px_#000000]">
                <span>⚡ 60-SEC SETUP</span>
              </span>
              <Link
                href="/deepakmardi22"
                className="flex items-center gap-1 bg-[#FFE600] border-2 border-black rounded-lg px-2.5 py-1 shadow-[2px_2px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140"
              >
                <span>LIVE DEMO</span>
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[3]" />
              </Link>
            </div>
          </div>

          {/* 3D-Tilt Interactive Phone Mockup with Neo-Brutal Badges */}
          <div className="mt-12 w-full flex justify-center">
            <InteractiveHeroPhone />
          </div>
        </section>

        {/* 2. Infinite Creator Platform Marquee */}
        <InfiniteMarquee />

        {/* 3. Global Proof & Edge Metrics Section (Structural Brutalist Grid) */}
        <section className="border-b-3 border-black bg-white select-none">
          <div className="mx-auto max-w-6xl grid grid-cols-2 md:grid-cols-4 divide-y-2 md:divide-y-0 md:divide-x-2 divide-black text-center">
            <div className="p-6 sm:p-8 space-y-2">
              <div className="text-4xl sm:text-5xl font-black font-mono text-black tracking-tight">
                &lt; 8ms
              </div>
              <div className="inline-block rounded-md border-2 border-black bg-[#FFE600] px-2 py-0.5 text-xs font-mono font-black uppercase shadow-[1.5px_1.5px_0px_0px_#000000]">
                Global TTFB
              </div>
              <p className="text-xs font-bold text-black/70">
                Executed on Cloudflare V8 edge isolates in 300+ cities
              </p>
            </div>

            <div className="p-6 sm:p-8 space-y-2">
              <div className="text-4xl sm:text-5xl font-black font-mono text-black tracking-tight">
                10 Systems
              </div>
              <div className="inline-block rounded-md border-2 border-black bg-[#A6FAE2] px-2 py-0.5 text-xs font-mono font-black uppercase shadow-[1.5px_1.5px_0px_0px_#000000]">
                Widget Design Systems
              </div>
              <p className="text-xs font-bold text-black/70">
                Neo-brutalist, Glass, Neumorphic, Clay, Terminal, Swiss, Editorial, Cyberpunk, Paper, Kinetic
              </p>
            </div>

            <div className="p-6 sm:p-8 space-y-2">
              <div className="text-4xl sm:text-5xl font-black font-mono text-black tracking-tight">
                0 Trackers
              </div>
              <div className="inline-block rounded-md border-2 border-black bg-[#FF6B8B] px-2 py-0.5 text-xs font-mono font-black uppercase shadow-[1.5px_1.5px_0px_0px_#000000]">
                Zero Tracking
              </div>
              <p className="text-xs font-bold text-black/70">
                Rotating daily SHA-256 hashes, zero third-party pixels
              </p>
            </div>

            <div className="p-6 sm:p-8 space-y-2">
              <div className="text-4xl sm:text-5xl font-black font-mono text-black tracking-tight">
                50+ Apps
              </div>
              <div className="inline-block rounded-md border-2 border-black bg-[#7DD3FC] px-2 py-0.5 text-xs font-mono font-black uppercase shadow-[1.5px_1.5px_0px_0px_#000000]">
                Zero-Connector Engine
              </div>
              <p className="text-xs font-bold text-black/70">
                Paste any link — auto-resolves to embeds, cards, and smart badges. No API keys.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Interactive 10 Widget Design Systems Showcase */}
        <section id="widgets" className="py-20 sm:py-24 px-4 sm:px-6">
          <div className="mx-auto max-w-6xl space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 rounded-lg border-2 border-black bg-[#7DD3FC] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-black shadow-[2px_2px_0px_0px_#000000]">
                <Sparkles className="h-3.5 w-3.5 stroke-[2.5]" />
                <span>10 Widget Design Systems</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-black leading-tight">
                10 genuine aesthetic systems. Not just color swaps.
              </h2>
              <p className="text-sm sm:text-base font-medium text-black/80 leading-relaxed">
                Link buttons are 80% of what users add. Every single style makes a link button feel native to its aesthetic family with custom shadows, physics, and tactile micro-interactions.
              </p>
            </div>

            <InteractiveBentoGrid />
          </div>
        </section>

        {/* 5. "Built for Your Craft" Interactive Tab Showcase */}
        <section id="craft" className="py-20 sm:py-24 px-4 sm:px-6 border-t-3 border-black bg-white">
          <div className="mx-auto max-w-6xl space-y-10 text-center">
            <div className="max-w-2xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 rounded-lg border-2 border-black bg-[#C4B5FD] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-black shadow-[2px_2px_0px_0px_#000000]">
                <Layers className="h-3.5 w-3.5 stroke-[2.5]" />
                <span>Custom Built For You</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-black leading-tight">
                A link in bio that adapts to what you build.
              </h2>
              <p className="text-sm sm:text-base font-medium text-black/80 leading-relaxed">
                Select your discipline to see how Linkdeck formats your work without rigid templates.
              </p>
            </div>

            <CraftTabsShowcase />
          </div>
        </section>

        {/* 6. Theme Engine Section */}
        <section id="themes" className="py-20 sm:py-24 px-4 sm:px-6 border-t-3 border-black bg-[#FAF8F5]">
          <div className="mx-auto max-w-6xl text-center space-y-8">
            <div className="max-w-2xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 rounded-lg border-2 border-black bg-[#FF6B8B] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-black shadow-[2px_2px_0px_0px_#000000]">
                <Palette className="h-3.5 w-3.5 stroke-[2.5]" />
                <span>Design System Switcher</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-black leading-tight">
                8 handcrafted themes. 1-click transformation.
              </h2>
              <p className="text-sm sm:text-base font-medium text-black/80 leading-relaxed">
                From Terminal CRT phosphors to high-contrast geometric brutalism. Switch themes anytime with instant real-time canvas updates.
              </p>
            </div>

            <ThemeExplorer />
          </div>
        </section>

        {/* 7. Zero-Connector Integration Engine Section ─────────────────────── */}
        <section id="integrations" className="py-20 sm:py-24 px-4 sm:px-6 border-t-3 border-black bg-white">
          <div className="mx-auto max-w-6xl space-y-12">

            {/* Header */}
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 rounded-lg border-2 border-black bg-[#A6FAE2] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-black shadow-[2px_2px_0px_0px_#000000]">
                <Zap className="h-3.5 w-3.5 stroke-[2.5]" />
                <span>Zero-Connector Engine</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-black leading-tight">
                Paste any link.{" "}
                <span className="inline-block bg-[#A6FAE2] border-2 border-black px-3 rounded-xl shadow-[4px_4px_0px_0px_#000000] -rotate-1">
                  It just works.
                </span>
              </h2>
              <p className="text-sm sm:text-base font-medium text-black/80 leading-relaxed">
                No OAuth flows. No API keys. No platform registrations. Linkdeck automatically resolves every URL into the richest possible representation through a smart 5-tier pipeline — in milliseconds.
              </p>
            </div>

            {/* 5-Tier Pipeline Diagram */}
            <div className="rounded-2xl border-3 border-black bg-[#FAF8F5] shadow-[8px_8px_0px_0px_#000000] overflow-hidden">
              {/* Top Bar */}
              <div className="border-b-3 border-black bg-[#FFE600] px-6 py-3 flex items-center gap-3">
                <div className="flex gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-black/20 border border-black" />
                  <span className="h-3 w-3 rounded-full bg-black/20 border border-black" />
                  <span className="h-3 w-3 rounded-full bg-black/20 border border-black" />
                </div>
                <code className="text-xs font-mono font-black text-black tracking-wider">linkdeck://resolve-link</code>
              </div>

              <div className="p-6 sm:p-8">
                {/* URL Input mockup */}
                <div className="flex items-center gap-3 rounded-xl border-2 border-black bg-white px-4 py-3 shadow-[3px_3px_0px_0px_#000000] mb-6">
                  <Link2 className="h-4 w-4 shrink-0 text-black/40 stroke-[2.5]" />
                  <span className="font-mono text-sm text-black/60 flex-1">https://github.com/vercel/next.js</span>
                  <span className="text-[11px] font-mono font-black bg-[#A6FAE2] border border-black px-2 py-0.5 rounded-md">↵ PASTE</span>
                </div>

                {/* 5 Tier rows */}
                {[
                  {
                    tier: "01",
                    bg: "bg-[#FFE600]",
                    label: "Static Transform",
                    sublabel: "0ms · No network",
                    desc: "Pure regex — Cal.com, Calendly, Tally, Google Forms, Loom, Figma, Spotify, Apple Music",
                    icon: <Zap className="h-4 w-4 stroke-[2.5]" />,
                    providers: ["Cal.com", "Calendly", "Loom", "Figma", "Spotify"],
                    providerBg: "bg-[#FFE600]/50",
                    active: false,
                  },
                  {
                    tier: "02",
                    bg: "bg-[#7DD3FC]",
                    label: "oEmbed Registry",
                    sublabel: "Public JSON · 24h cache",
                    desc: "YouTube, Vimeo, Spotify, SoundCloud, TikTok, Reddit, CodePen — no auth required",
                    icon: <Video className="h-4 w-4 stroke-[2.5]" />,
                    providers: ["YouTube", "Vimeo", "SoundCloud", "TikTok", "CodePen"],
                    providerBg: "bg-[#7DD3FC]/50",
                    active: false,
                  },
                  {
                    tier: "03",
                    bg: "bg-[#C4B5FD]",
                    label: "Public APIs",
                    sublabel: "No API key · 1h cache",
                    desc: "GitHub profiles & repos, npm, PyPI, Bluesky, Dev.to, RSS/Atom feeds",
                    icon: <Github className="h-4 w-4 stroke-[2.5]" />,
                    providers: ["GitHub", "npm", "PyPI", "Bluesky", "Dev.to"],
                    providerBg: "bg-[#C4B5FD]/50",
                    active: true,
                  },
                  {
                    tier: "04",
                    bg: "bg-[#FF6B8B]",
                    label: "Smart Badge Engine",
                    sublabel: "50+ domains · Instant",
                    desc: "Stripe, Gumroad, Ko-fi, Patreon, BuyMeACoffee — Buy / Support / Book badges auto-applied",
                    icon: <CreditCard className="h-4 w-4 stroke-[2.5]" />,
                    providers: ["Stripe", "Ko-fi", "Patreon", "Gumroad", "Polar"],
                    providerBg: "bg-[#FF6B8B]/30",
                    active: false,
                  },
                  {
                    tier: "05",
                    bg: "bg-[#A6FAE2]",
                    label: "Open Graph Fallback",
                    sublabel: "Any URL · 128KB cap",
                    desc: "SSRF-safe OG scraper — title, image, description, favicon for every web URL",
                    icon: <Globe2 className="h-4 w-4 stroke-[2.5]" />,
                    providers: ["Any URL", "og:title", "og:image", "favicon", "og:desc"],
                    providerBg: "bg-[#A6FAE2]/50",
                    active: false,
                  },
                ].map((row) => (
                  <div
                    key={row.tier}
                    className={`group flex flex-col sm:flex-row sm:items-start gap-4 rounded-xl border-2 ${row.active ? "border-black shadow-[4px_4px_0px_0px_#000000]" : "border-black/30"} p-4 mb-3 last:mb-0 transition-all duration-140 hover:border-black hover:shadow-[4px_4px_0px_0px_#000000] bg-white`}
                  >
                    {/* Tier badge */}
                    <div className={`shrink-0 flex items-center gap-2.5 ${row.bg} border-2 border-black rounded-lg px-3 py-2 shadow-[2px_2px_0px_0px_#000000] self-start`}>
                      {row.icon}
                      <span className="font-mono font-black text-xs text-black">T{row.tier}</span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-black text-sm text-black">{row.label}</span>
                        <span className="text-[11px] font-mono font-bold text-black/50 border border-black/20 rounded px-1.5 py-0.5">{row.sublabel}</span>
                        {row.active && (
                          <span className="text-[11px] font-mono font-black bg-black text-white rounded px-2 py-0.5">MATCHED ↓</span>
                        )}
                      </div>
                      <p className="text-xs font-medium text-black/70 leading-relaxed">{row.desc}</p>
                      {/* Provider pills */}
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {row.providers.map((p) => (
                          <span key={p} className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md border border-black/20 ${row.providerBg} text-black`}>{p}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Smart Badge showcase row */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="font-mono font-black text-xs uppercase tracking-wider text-black/50">Smart Badges Auto-Applied →</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {[
                  { icon: <CreditCard className="h-3.5 w-3.5" />, label: "Buy", domain: "gumroad.com", bg: "bg-emerald-100 border-emerald-400", text: "text-emerald-800" },
                  { icon: <Coffee className="h-3.5 w-3.5" />, label: "Support", domain: "ko-fi.com", bg: "bg-rose-100 border-rose-400", text: "text-rose-800" },
                  { icon: <Calendar className="h-3.5 w-3.5" />, label: "Book", domain: "cal.com", bg: "bg-blue-100 border-blue-400", text: "text-blue-800" },
                  { icon: <Heart className="h-3.5 w-3.5" />, label: "Support", domain: "patreon.com", bg: "bg-rose-100 border-rose-400", text: "text-rose-800" },
                  { icon: <Github className="h-3.5 w-3.5" />, label: "GitHub", domain: "github.com", bg: "bg-amber-100 border-amber-400", text: "text-amber-800" },
                  { icon: <Package className="h-3.5 w-3.5" />, label: "npm", domain: "npmjs.com", bg: "bg-amber-100 border-amber-400", text: "text-amber-800" },
                  { icon: <ShoppingBag className="h-3.5 w-3.5" />, label: "Buy", domain: "lemonsqueezy.com", bg: "bg-emerald-100 border-emerald-400", text: "text-emerald-800" },
                  { icon: <Radio className="h-3.5 w-3.5" />, label: "Listen", domain: "soundcloud.com", bg: "bg-zinc-100 border-zinc-400", text: "text-zinc-800" },
                  { icon: <Music2 className="h-3.5 w-3.5" />, label: "Listen", domain: "spotify.com", bg: "bg-zinc-100 border-zinc-400", text: "text-zinc-800" },
                ].map((badge) => (
                  <div
                    key={badge.domain}
                    className="flex items-center gap-2.5 rounded-xl border-2 border-black bg-white px-4 py-3 shadow-[3px_3px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-black/20 bg-white">
                      {badge.icon}
                    </span>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-black leading-none">{badge.domain}</span>
                      <span className={`text-[11px] font-black uppercase tracking-wide mt-0.5 px-1.5 py-0.5 rounded-md border ${badge.bg} ${badge.text}`}>{badge.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3 security / perf stat pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { stat: "0ms", label: "For static transforms", sub: "Pure regex, no network call ever", bg: "bg-[#FFE600]" },
                { stat: "128KB", label: "Max HTML read", sub: "SSRF-safe stream cap, private IPs blocked", bg: "bg-[#A6FAE2]" },
                { stat: "24h", label: "Edge cache TTL", sub: "s-maxage=86400 on oEmbed & OG results", bg: "bg-[#7DD3FC]" },
              ].map((s) => (
                <div key={s.stat} className={`rounded-2xl border-3 border-black ${s.bg} p-6 shadow-[5px_5px_0px_0px_#000000] text-left`}>
                  <div className="text-4xl font-black font-mono text-black tracking-tight">{s.stat}</div>
                  <div className="mt-1 text-sm font-black text-black">{s.label}</div>
                  <div className="mt-1 text-xs font-medium text-black/70">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Competitive Breakdown Matrix */}
        <section id="compare" className="py-20 sm:py-24 px-4 sm:px-6 border-t-3 border-black bg-white">
          <div className="mx-auto max-w-5xl text-center space-y-10">
            <div className="max-w-2xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 rounded-lg border-2 border-black bg-[#FFE600] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-black shadow-[2px_2px_0px_0px_#000000]">
                <Shield className="h-3.5 w-3.5 stroke-[2.5]" />
                <span>Architecture Comparison</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-black leading-tight">
                Built for craft, not advertising.
              </h2>
              <p className="text-sm sm:text-base font-medium text-black/80 leading-relaxed">
                See why creators and engineers are switching from Linktree and Beacons to Linkdeck.
              </p>
            </div>

            {/* Neo-Brutalist Comparison Table */}
            <div className="overflow-x-auto rounded-2xl border-3 border-black bg-white shadow-[8px_8px_0px_0px_#000000]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-3 border-black bg-[#FFE600] text-xs font-mono uppercase tracking-wider text-black">
                    <th className="py-4 px-6 font-black">Capability</th>
                    <th className="py-4 px-6 font-black bg-[#A6FAE2] border-x-2 border-black">
                      Linkdeck (Edge)
                    </th>
                    <th className="py-4 px-6 font-black">Linktree</th>
                    <th className="py-4 px-6 font-black">Beacons</th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-black text-xs sm:text-sm font-medium">
                  <tr>
                    <td className="py-4 px-6 font-bold text-black">Edge Response Latency</td>
                    <td className="py-4 px-6 font-mono font-black text-black bg-[#A6FAE2]/40 border-x-2 border-black">
                      &lt; 8ms (Global Cloudflare V8)
                    </td>
                    <td className="py-4 px-6 text-black/70">350ms to 1.2s</td>
                    <td className="py-4 px-6 text-black/70">200ms to 600ms</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-bold text-black">Content Architecture</td>
                    <td className="py-4 px-6 font-bold text-black bg-[#A6FAE2]/40 border-x-2 border-black">
                      15 modular widgets (Audio, Projects, Forms)
                    </td>
                    <td className="py-4 px-6 text-black/70">Single-column buttons</td>
                    <td className="py-4 px-6 text-black/70">Fixed builder cards</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-bold text-black">Link Intelligence</td>
                    <td className="py-4 px-6 font-bold text-black bg-[#A6FAE2]/40 border-x-2 border-black">
                      Zero-Connector Engine — 50+ auto-embeds, smart badges
                    </td>
                    <td className="py-4 px-6 text-black/70">Paste URL → plain button</td>
                    <td className="py-4 px-6 text-black/70">Manual embed setup</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-bold text-black">Visitor Tracking</td>
                    <td className="py-4 px-6 font-black text-black bg-[#A6FAE2]/40 border-x-2 border-black">
                      0 tracking cookies, rotating hashes
                    </td>
                    <td className="py-4 px-6 text-black/70">Third-party tracking pixels</td>
                    <td className="py-4 px-6 text-black/70">Analytics advertising pixels</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-bold text-black">Design &amp; Aesthetics</td>
                    <td className="py-4 px-6 font-bold text-black bg-[#A6FAE2]/40 border-x-2 border-black">
                      10 Widget Design Systems (Clay, CRT, Swiss, Cyberpunk, etc.)
                    </td>
                    <td className="py-4 px-6 text-black/70">Bland generic presets</td>
                    <td className="py-4 px-6 text-black/70">Standard templates</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-bold text-black">Growth Path</td>
                    <td className="py-4 px-6 font-bold text-black bg-[#A6FAE2]/40 border-x-2 border-black">
                      Seamless expansion into full website
                    </td>
                    <td className="py-4 px-6 text-black/70">Forces rebuild on Framer</td>
                    <td className="py-4 px-6 text-black/70">Locked in suite</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 9. Interactive FAQ Accordion */}
        <section id="faq" className="py-20 sm:py-24 px-4 sm:px-6 border-t-3 border-black bg-[#FAF8F5]">
          <div className="mx-auto max-w-4xl space-y-10 text-center">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-lg border-2 border-black bg-[#A6FAE2] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-black shadow-[2px_2px_0px_0px_#000000]">
                <Sparkles className="h-3.5 w-3.5 stroke-[2.5]" />
                <span>Frequently Asked</span>
              </span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-black leading-tight">
                Questions? Answered.
              </h2>
            </div>

            <InteractiveFaq />
          </div>
        </section>

        {/* 10. High-Energy Bottom Billboard Banner */}
        <section className="py-20 sm:py-24 px-4 sm:px-6 border-t-3 border-black bg-[#FAF8F5]">
          <div className="mx-auto max-w-4xl rounded-3xl border-3 sm:border-4 border-black bg-[#FFE600] p-8 sm:p-14 shadow-[10px_10px_0px_0px_#000000] text-center relative overflow-hidden">
            {/* Retro Corner Starburst Badges */}
            <div className="inline-flex items-center gap-2 rounded-lg border-2 border-black bg-white px-3.5 py-1 text-xs font-mono font-black uppercase text-black shadow-[2px_2px_0px_0px_#000000] mb-4">
              <span>✦ CLAIM YOUR CORNER ✦</span>
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-black leading-tight">
              Claim your corner of the internet today.
            </h2>
            <p className="mt-4 text-base sm:text-lg font-medium text-black/85 max-w-[44ch] mx-auto leading-relaxed">
              Set up your profile in under two minutes. Free to start, deployed worldwide on Cloudflare Workers.
            </p>

            <div className="mt-8 max-w-lg mx-auto">
              <ClaimHandleForm />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs font-mono font-black text-black">
              <span>✓ NO ADS</span>
              <span>·</span>
              <span>✓ CUSTOM DOMAIN READY</span>
              <span>·</span>
              <span>✓ 100% DATA OWNERSHIP</span>
            </div>
          </div>
        </section>
      </main>

      {/* 11. Neo-Brutalist Production Footer */}
      <footer className="border-t-3 border-black pt-14 pb-10 px-6 bg-white relative z-10">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b-2 border-black text-left">
            <div className="space-y-3">
              <span className="inline-block text-xs font-mono font-black uppercase tracking-wider text-black bg-[#FFE600] px-2 py-0.5 border border-black rounded">
                Product
              </span>
              <ul className="space-y-2 text-xs font-bold text-black/80">
                <li>
                  <Link href="#widgets" className="hover:underline">
                    10 Widget Design Systems
                  </Link>
                </li>
                <li>
                  <Link href="#craft" className="hover:underline">
                    Craft Solutions
                  </Link>
                </li>
                <li>
                  <Link href="#integrations" className="hover:underline">
                    Zero-Connector Engine
                  </Link>
                </li>
                <li>
                  <Link href="#themes" className="hover:underline">
                    8 Design Systems
                  </Link>
                </li>
                <li>
                  <Link href="/deepakmardi22" className="hover:underline">
                    Live Example Profile
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <span className="inline-block text-xs font-mono font-black uppercase tracking-wider text-black bg-[#A6FAE2] px-2 py-0.5 border border-black rounded">
                Resources
              </span>
              <ul className="space-y-2 text-xs font-bold text-black/80">
                <li>
                  <Link href="/dashboard" className="hover:underline">
                    Widget Editor
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:underline">
                    Creator Sign In
                  </Link>
                </li>
                <li>
                  <a
                    href="https://github.com/iamdeepakmardi/Linkdeck"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    Open Source Repos
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <span className="inline-block text-xs font-mono font-black uppercase tracking-wider text-black bg-[#7DD3FC] px-2 py-0.5 border border-black rounded">
                Trust &amp; Privacy
              </span>
              <ul className="space-y-2 text-xs font-bold text-black/80">
                <li>0 Tracking Cookies</li>
                <li>GDPR / DNT / Sec-GPC</li>
                <li>Cloudflare Turnstile Verified</li>
                <li>Lightweight V8 Isolates</li>
              </ul>
            </div>

            <div className="space-y-3">
              <span className="inline-block text-xs font-mono font-black uppercase tracking-wider text-black bg-[#FF6B8B] px-2 py-0.5 border border-black rounded">
                Community
              </span>
              <ul className="space-y-2 text-xs font-bold text-black/80">
                <li>
                  <a
                    href="https://github.com/iamdeepakmardi/Linkdeck"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline inline-flex items-center gap-1"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <Link href="/register" className="hover:underline">
                    Claim Username
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold text-black/80">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded bg-[#FFE600] border-2 border-black flex items-center justify-center font-black text-xs">
                L
              </div>
              <span className="font-black text-black text-sm">Linkdeck</span>
              <span>&copy; 2026. High-performance link-in-bio platform.</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 rounded-full border-2 border-black bg-[#A6FAE2] px-3 py-1 font-mono text-xs font-black shadow-[2px_2px_0px_0px_#000000]">
                <span className="h-2 w-2 rounded-full bg-[#10B981] border border-black animate-pulse" />
                <span>300+ EDGE NODES ACTIVE</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
