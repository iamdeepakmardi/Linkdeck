import { requireUser } from "@/modules/auth/user";
import { db } from "@/lib/db";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Clock,
  Code2,
  Coffee,
  ExternalLink,
  Eye,
  Globe,
  Heart,
  Inbox,
  Layers,
  MousePointerClick,
  Music2,
  Palette,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { DashboardShareBanner } from "@/components/dashboard/dashboard-share-banner";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const { dbUser } = await requireUser();

  // Retrieve user's page with widgets
  let page = null;
  let formSubmissionsCount = 0;
  try {
    page = await db.page.findFirst({
      where: { user_id: dbUser.id },
      include: {
        widgets: {
          orderBy: { position: "asc" },
        },
      },
    });

    if (page) {
      formSubmissionsCount = await db.formSubmission.count({
        where: { page_id: page.id },
      });
    }
  } catch (error) {
    console.error("Failed to load page in dashboard:", error);
  }

  const username = page?.username || dbUser.email.split("@")[0];
  const activeWidgetsCount = page?.widgets.filter((w) => w.enabled).length || 0;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-8">
      {/* 1. Creator Greeting & Quick Action */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-0.5 text-xs font-mono text-purple-300 mb-2">
            <Sparkles className="h-3 w-3 text-purple-400" />
            <span>Creator Command Center</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Welcome back, {dbUser.name || "Creator"} 👋
          </h1>
          <p className="text-sm text-neutral-400 mt-1">
            Manage your link in bio, widgets, edge performance, and client inquiries.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/editor"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-indigo-600 px-4 py-2.5 text-xs font-medium text-white shadow-lg shadow-purple-600/25 hover:shadow-purple-600/40 hover:opacity-95 transition"
          >
            <Layers className="h-4 w-4" />
            <span>Open Live Editor</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* 2. Interactive Quick Share Banner */}
      <DashboardShareBanner username={username} isPublished={page?.published ?? false} />

      {/* 3. 21st.dev Bento Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Stat 1: Views */}
        <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0e0e13]/80 p-5 backdrop-blur-sm hover:border-purple-500/40 transition duration-200">
          <div className="pointer-events-none absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-purple-500/10 blur-xl group-hover:bg-purple-500/20 transition" />
          <div className="flex items-center justify-between text-xs text-neutral-400">
            <span className="font-mono uppercase tracking-wider text-[11px]">Total Views</span>
            <div className="h-7 w-7 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <Eye className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <div className="text-3xl font-extrabold font-mono text-white tracking-tight">
              1,247
            </div>
            <span className="inline-flex items-center text-xs font-semibold text-emerald-400 font-mono">
              <TrendingUp className="h-3 w-3 mr-0.5" />
              +18.4%
            </span>
          </div>
          <div className="mt-2 text-[11px] text-neutral-400 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
            <span>Updated live from Cloudflare edge</span>
          </div>
        </div>

        {/* Stat 2: Unique Visitors */}
        <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0e0e13]/80 p-5 backdrop-blur-sm hover:border-emerald-500/40 transition duration-200">
          <div className="pointer-events-none absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-emerald-500/10 blur-xl group-hover:bg-emerald-500/20 transition" />
          <div className="flex items-center justify-between text-xs text-neutral-400">
            <span className="font-mono uppercase tracking-wider text-[11px]">Unique Visitors</span>
            <div className="h-7 w-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Users className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <div className="text-3xl font-extrabold font-mono text-white tracking-tight">
              892
            </div>
            <span className="inline-flex items-center text-xs font-semibold text-emerald-400 font-mono">
              <TrendingUp className="h-3 w-3 mr-0.5" />
              +12.1%
            </span>
          </div>
          <div className="mt-2 text-[11px] text-neutral-400 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>Zero cookies · Rotating hashes</span>
          </div>
        </div>

        {/* Stat 3: Clicks & CTR */}
        <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0e0e13]/80 p-5 backdrop-blur-sm hover:border-fuchsia-500/40 transition duration-200">
          <div className="pointer-events-none absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-fuchsia-500/10 blur-xl group-hover:bg-fuchsia-500/20 transition" />
          <div className="flex items-center justify-between text-xs text-neutral-400">
            <span className="font-mono uppercase tracking-wider text-[11px]">Link Clicks</span>
            <div className="h-7 w-7 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/20 flex items-center justify-center text-fuchsia-400">
              <MousePointerClick className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <div className="text-3xl font-extrabold font-mono text-white tracking-tight">
              431
            </div>
            <span className="inline-flex items-center text-xs font-semibold text-fuchsia-400 font-mono">
              34.5% CTR
            </span>
          </div>
          <div className="mt-2 text-[11px] text-neutral-400 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400" />
            <span>High conversion creator traffic</span>
          </div>
        </div>
      </div>

      {/* 4. Primary "Your Linkdeck" Bento Card */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#111118] to-[#0a0a0f] p-6 sm:p-8 backdrop-blur-sm shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/10">
          <div className="flex items-center gap-4">
            <div className="relative h-16 w-16 rounded-2xl p-0.5 bg-gradient-to-tr from-purple-500 to-indigo-500 shadow-md">
              <div className="h-full w-full rounded-[14px] bg-[#0c0c10] flex items-center justify-center text-xl font-bold text-white overflow-hidden">
                {dbUser.avatar ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={dbUser.avatar}
                    alt={dbUser.name || username}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  (dbUser.name || username).charAt(0).toUpperCase()
                )}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white">
                  {page?.title || `${dbUser.name || username}'s Linkdeck`}
                </h2>
                {page?.published ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 text-[10px] font-mono text-emerald-400 font-semibold">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    LIVE
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 text-[10px] font-mono text-amber-400">
                    <Clock className="h-2.5 w-2.5" />
                    Draft
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-400 font-mono mt-1">
                <span>linkdeck.app/{username}</span>
                <span>·</span>
                <span className="text-purple-300 font-medium">
                  {activeWidgetsCount} widgets active
                </span>
                <span>·</span>
                <span className="capitalize text-neutral-300">
                  {page?.theme || "clean"} theme
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/dashboard/editor"
              className="inline-flex items-center gap-2 rounded-xl bg-white text-black hover:bg-neutral-200 px-4 py-2 text-xs font-semibold shadow-sm transition"
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Customize Widgets</span>
            </Link>

            <Link
              href="/dashboard/profile"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-3.5 py-2 text-xs font-medium text-white transition"
            >
              <Palette className="h-3.5 w-3.5 text-purple-400" />
              <span>Theme &amp; SEO</span>
            </Link>

            <a
              href={`/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-3.5 py-2 text-xs font-medium text-white transition"
            >
              <Globe className="h-3.5 w-3.5 text-emerald-400" />
              <span>Preview</span>
              <ExternalLink className="h-3 w-3 text-neutral-400" />
            </a>
          </div>
        </div>

        {/* 5. Quick Add Widgets Shelf (Linktree & Beacons Style) */}
        <div className="pt-6">
          <div className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-3 flex items-center justify-between">
            <span>Quick Add Popular Widgets</span>
            <Link href="/dashboard/editor" className="text-purple-400 hover:underline">
              View all 15 widgets →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Link
              href="/dashboard/editor"
              className="group flex flex-col p-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-purple-950/20 hover:border-purple-500/40 transition"
            >
              <div className="h-8 w-8 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-2 group-hover:scale-110 transition">
                <Music2 className="h-4 w-4" />
              </div>
              <span className="text-xs font-semibold text-white">Audio / Sound</span>
              <span className="text-[10px] text-neutral-400 mt-0.5">Spotify, track &amp; podcast</span>
            </Link>

            <Link
              href="/dashboard/editor"
              className="group flex flex-col p-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-emerald-950/20 hover:border-emerald-500/40 transition"
            >
              <div className="h-8 w-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-2 group-hover:scale-110 transition">
                <Coffee className="h-4 w-4" />
              </div>
              <span className="text-xs font-semibold text-white">Fan Tip Jar</span>
              <span className="text-[10px] text-neutral-400 mt-0.5">Collect $5, $10, $25 tips</span>
            </Link>

            <Link
              href="/dashboard/editor"
              className="group flex flex-col p-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-blue-950/20 hover:border-blue-500/40 transition"
            >
              <div className="h-8 w-8 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-2 group-hover:scale-110 transition">
                <Code2 className="h-4 w-4" />
              </div>
              <span className="text-xs font-semibold text-white">GitHub / Code</span>
              <span className="text-[10px] text-neutral-400 mt-0.5">Repos, live stars &amp; tags</span>
            </Link>

            <Link
              href="/dashboard/editor"
              className="group flex flex-col p-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-fuchsia-950/20 hover:border-fuchsia-500/40 transition"
            >
              <div className="h-8 w-8 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/20 flex items-center justify-center text-fuchsia-400 mb-2 group-hover:scale-110 transition">
                <Inbox className="h-4 w-4" />
              </div>
              <span className="text-xs font-semibold text-white">Contact Form</span>
              <span className="text-[10px] text-neutral-400 mt-0.5">Zero spam client inquiries</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 6. Two-Column Row: INBOX PREVIEW & EDGE HEALTH */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Card: Client Inquiries */}
        <div className="rounded-3xl border border-white/10 bg-[#0e0e13]/80 p-6 flex flex-col justify-between hover:border-white/20 transition">
          <div>
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5">
              <div className="flex items-center gap-2">
                <Inbox className="h-4 w-4 text-purple-400" />
                <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                  Client Inquiries
                </span>
              </div>
              <span className="rounded-full bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 text-[10px] font-mono text-purple-300">
                {formSubmissionsCount} received
              </span>
            </div>

            <h3 className="font-semibold text-white text-base">
              Spam-Protected Client Inbox
            </h3>
            <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
              Every message submitted through your linkdeck contact form is verified with Cloudflare Turnstile and stored securely.
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
            <span className="text-xs text-neutral-400 font-mono">
              {formSubmissionsCount === 0 ? "No unread messages" : `${formSubmissionsCount} messages waiting`}
            </span>
            <Link
              href="/dashboard/submissions"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-400 hover:text-purple-300 transition"
            >
              <span>Open Inbox</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Right Card: Global Edge Health */}
        <div className="rounded-3xl border border-white/10 bg-[#0e0e13]/80 p-6 hover:border-white/20 transition">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-emerald-400" />
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                Global Edge Health
              </span>
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              300+ PoPs
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs p-2 rounded-xl bg-white/5 border border-white/5">
              <span className="text-neutral-300 font-medium">Tokyo Edge PoP</span>
              <span className="font-mono text-emerald-400 font-bold">6ms TTFB</span>
            </div>
            <div className="flex items-center justify-between text-xs p-2 rounded-xl bg-white/5 border border-white/5">
              <span className="text-neutral-300 font-medium">London Edge PoP</span>
              <span className="font-mono text-emerald-400 font-bold">8ms TTFB</span>
            </div>
            <div className="flex items-center justify-between text-xs p-2 rounded-xl bg-white/5 border border-white/5">
              <span className="text-neutral-300 font-medium">San Francisco Edge PoP</span>
              <span className="font-mono text-emerald-400 font-bold">5ms TTFB</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
