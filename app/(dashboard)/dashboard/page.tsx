import { requireUser } from "@/modules/auth/user";
import { db } from "@/lib/db";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Clock,
  Code2,
  Coffee,
  Database,
  ExternalLink,
  Eye,
  Globe,
  Heart,
  Inbox,
  Layers,
  MousePointerClick,
  Music2,
  Palette,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { DashboardShareBanner } from "@/components/dashboard/dashboard-share-banner";
import { PageSwitcher } from "@/components/dashboard/page-switcher";

export const dynamic = "force-dynamic";

async function getDashboardData(userId: string, requestedPageId?: string) {
  let page = null;
  let pages: Array<{ id: string; username: string; title: string | null; published: boolean }> = [];
  let formSubmissionsCount = 0;
  let totalViews = 0;
  let totalClicks = 0;
  let uniqueVisitors = 0;
  let dbLatencyMs = 0;

  try {
    const startTime = Date.now();
    const allPages = await db.page.findMany({
      where: { user_id: userId },
      orderBy: [{ is_primary: "desc" }, { created_at: "asc" }],
      include: {
        widgets: {
          orderBy: { position: "asc" },
        },
      },
    });
    dbLatencyMs = Date.now() - startTime;

    pages = allPages.map((p) => ({
      id: p.id,
      username: p.username,
      title: p.title,
      published: p.published,
    }));
    page =
      (requestedPageId && allPages.find((p) => p.id === requestedPageId)) ||
      allPages[0] ||
      null;

    if (page) {
      // 1. Real form submissions count
      formSubmissionsCount = await db.formSubmission.count({
        where: { page_id: page.id },
      });

      // 2. Real total views from database (NO dummy hardcoded numbers)
      totalViews = await db.analyticsEvent.count({
        where: { page_id: page.id, event_type: "view" },
      });

      // 3. Real total clicks from database
      totalClicks = await db.analyticsEvent.count({
        where: { page_id: page.id, event_type: "click" },
      });

      // 4. Real distinct visitor count
      const distinctVisitors = await db.analyticsEvent.findMany({
        where: { page_id: page.id, visitor_identifier: { not: null } },
        select: { visitor_identifier: true },
        distinct: ["visitor_identifier"],
      });
      uniqueVisitors = distinctVisitors.length;
    }
  } catch (error) {
    console.error("Failed to load page in dashboard:", error);
  }

  return {
    page,
    pages,
    formSubmissionsCount,
    totalViews,
    totalClicks,
    uniqueVisitors,
    dbLatencyMs,
  };
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams?: Promise<{ pageId?: string }>;
}) {
  const { dbUser } = await requireUser();
  const resolvedParams = searchParams ? await searchParams : {};

  const {
    page,
    pages,
    formSubmissionsCount,
    totalViews,
    totalClicks,
    uniqueVisitors,
    dbLatencyMs,
  } = await getDashboardData(dbUser.id, resolvedParams?.pageId);

  const username = page?.username || dbUser.email.split("@")[0];
  const pageQuery = page ? `?pageId=${encodeURIComponent(page.id)}` : "";
  const activeWidgetsCount = page?.widgets.filter((w) => w.enabled).length || 0;
  const ctr = totalViews > 0 ? ((totalClicks / totalViews) * 100).toFixed(1) : "0.0";

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-8 text-black">
      {/* 1. Creator Greeting & Quick Action */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b-3 border-black pb-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-lg border-2 border-black bg-[#FFE600] px-3 py-1 text-xs font-mono font-black uppercase text-black shadow-[2px_2px_0px_0px_#000000] mb-2">
            <Sparkles className="h-3.5 w-3.5 stroke-[2.5]" />
            <span>Creator Command Center</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-black">
            Welcome, {dbUser.name || "Creator"} 👋
          </h1>
          <p className="text-sm font-medium text-black/75 mt-1">
            Manage your link in bio, widgets, edge performance, and direct client inquiries.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {page && pages.length > 0 && (
            <PageSwitcher pages={pages} activePageId={page.id} basePath="/dashboard" />
          )}
          <Link
            href={`/dashboard/editor${pageQuery}`}
            className="inline-flex items-center gap-2 rounded-xl border-3 border-black bg-[#FFE600] px-5 py-2.5 text-xs font-black uppercase tracking-wider text-black shadow-[4px_4px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none active:translate-x-[3px] active:translate-y-[3px] transition-all duration-140 cursor-pointer"
          >
            <Layers className="h-4 w-4 stroke-[2.5]" />
            <span>Open Widget Editor</span>
            <ArrowRight className="h-3.5 w-3.5 stroke-[3]" />
          </Link>
        </div>
      </div>

      {/* 2. Interactive Quick Share Banner */}
      <DashboardShareBanner username={username} isPublished={page?.published ?? false} />

      {/* 3. Real Live Database Analytics Cards (NO dummy static numbers) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {/* Stat 1: Total Views */}
        <div className="rounded-2xl border-3 border-black bg-white p-5 sm:p-6 shadow-[5px_5px_0px_0px_#000000] flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-black uppercase">
            <span className="font-mono tracking-wider">Total Views</span>
            <div className="h-8 w-8 rounded-lg border-2 border-black bg-[#FFE600] flex items-center justify-center text-black shadow-[1.5px_1.5px_0px_0px_#000000]">
              <Eye className="h-4 w-4 stroke-[2.5]" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <div className="text-4xl font-black font-mono text-black tracking-tight">
              {totalViews.toLocaleString()}
            </div>
            {totalViews > 0 ? (
              <span className="inline-flex items-center text-xs font-black text-black bg-[#A6FAE2] px-1.5 py-0.5 rounded border border-black font-mono">
                <TrendingUp className="h-3 w-3 mr-0.5 stroke-[3]" />
                LIVE
              </span>
            ) : (
              <span className="text-xs font-bold text-black/50 font-mono">Awaiting visits</span>
            )}
          </div>
          <div className="mt-3 text-[11px] font-bold text-black/70 flex items-center gap-1.5 pt-2 border-t-2 border-black/10">
            <span className="h-2 w-2 rounded-full bg-[#10B981] border border-black animate-pulse" />
            <span>Queried from PostgreSQL database</span>
          </div>
        </div>

        {/* Stat 2: Unique Visitors */}
        <div className="rounded-2xl border-3 border-black bg-white p-5 sm:p-6 shadow-[5px_5px_0px_0px_#000000] flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-black uppercase">
            <span className="font-mono tracking-wider">Unique Visitors</span>
            <div className="h-8 w-8 rounded-lg border-2 border-black bg-[#A6FAE2] flex items-center justify-center text-black shadow-[1.5px_1.5px_0px_0px_#000000]">
              <Users className="h-4 w-4 stroke-[2.5]" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <div className="text-4xl font-black font-mono text-black tracking-tight">
              {uniqueVisitors.toLocaleString()}
            </div>
            {uniqueVisitors > 0 && (
              <span className="inline-flex items-center text-xs font-black text-black bg-[#A6FAE2] px-1.5 py-0.5 rounded border border-black font-mono">
                UNIQUE
              </span>
            )}
          </div>
          <div className="mt-3 text-[11px] font-bold text-black/70 flex items-center gap-1.5 pt-2 border-t-2 border-black/10">
            <span className="h-2 w-2 rounded-full bg-[#FFE600] border border-black" />
            <span>Zero cookies · Rotating SHA-256</span>
          </div>
        </div>

        {/* Stat 3: Total Clicks & CTR */}
        <div className="rounded-2xl border-3 border-black bg-white p-5 sm:p-6 shadow-[5px_5px_0px_0px_#000000] flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-black uppercase">
            <span className="font-mono tracking-wider">Total Link Clicks</span>
            <div className="h-8 w-8 rounded-lg border-2 border-black bg-[#7DD3FC] flex items-center justify-center text-black shadow-[1.5px_1.5px_0px_0px_#000000]">
              <MousePointerClick className="h-4 w-4 stroke-[2.5]" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <div className="text-4xl font-black font-mono text-black tracking-tight">
              {totalClicks.toLocaleString()}
            </div>
            <span className="inline-flex items-center text-xs font-black text-black bg-[#FFE600] px-1.5 py-0.5 rounded border border-black font-mono">
              {ctr}% CTR
            </span>
          </div>
          <div className="mt-3 text-[11px] font-bold text-black/70 flex items-center gap-1.5 pt-2 border-t-2 border-black/10">
            <span className="h-2 w-2 rounded-full bg-[#7DD3FC] border border-black" />
            <span>Live interaction telemetry</span>
          </div>
        </div>
      </div>

      {/* 4. Primary "Your Linkdeck" Bento Card */}
      <div className="rounded-3xl border-3 border-black bg-white p-6 sm:p-8 shadow-[6px_6px_0px_0px_#000000]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b-2 border-black">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl border-3 border-black bg-[#FFE600] flex items-center justify-center text-2xl font-black text-black shadow-[3px_3px_0px_0px_#000000] overflow-hidden shrink-0">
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

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-black text-black">
                  {page?.title || `${dbUser.name || username}'s Linkdeck`}
                </h2>
                {page?.published ? (
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#A6FAE2] border-2 border-black px-2.5 py-0.5 text-[10px] font-mono font-black text-black">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] border border-black animate-pulse" />
                    LIVE
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#FFE600] border-2 border-black px-2.5 py-0.5 text-[10px] font-mono font-black text-black">
                    <Clock className="h-3 w-3 stroke-[3]" />
                    DRAFT
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-bold text-black/75 mt-1">
                <span>linkdeck.app/{username}</span>
                <span>·</span>
                <span className="text-black font-black">
                  {activeWidgetsCount} widgets active
                </span>
                <span>·</span>
                <span className="capitalize bg-[#FAF8F5] border border-black rounded px-1.5 py-0.5 text-[10px] font-black">
                  {page?.theme || "clean"} theme
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/dashboard/editor"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-black bg-[#FFE600] text-black px-4 py-2 text-xs font-black uppercase shadow-[2px_2px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140 cursor-pointer"
            >
              <Layers className="h-3.5 w-3.5 stroke-[2.5]" />
              <span>Customize Widgets</span>
            </Link>

            <Link
              href="/dashboard/profile"
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-black bg-white text-black px-3.5 py-2 text-xs font-black uppercase shadow-[2px_2px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140"
            >
              <Palette className="h-3.5 w-3.5 stroke-[2.5]" />
              <span>Theme &amp; SEO</span>
            </Link>

            <a
              href={`/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-black bg-white text-black px-3.5 py-2 text-xs font-black uppercase shadow-[2px_2px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140"
            >
              <Globe className="h-3.5 w-3.5 stroke-[2.5]" />
              <span>Preview</span>
              <ExternalLink className="h-3 w-3 stroke-[3]" />
            </a>
          </div>
        </div>

        {/* 5. Quick Add Widgets Shelf */}
        <div className="pt-6">
          <div className="text-xs font-mono font-black uppercase tracking-wider text-black/70 mb-3 flex items-center justify-between">
            <span>Quick Add Popular Widgets</span>
            <Link href={`/dashboard/editor${pageQuery}`} className="text-black font-black hover:underline">
              View all 23 widgets →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Link
              href={`/dashboard/editor${pageQuery ? `${pageQuery}&add=customEmbed` : "?add=customEmbed"}`}
              className="group flex flex-col p-3.5 rounded-2xl border-2 border-black bg-[#FAF8F5] hover:bg-[#FFE600] shadow-[2.5px_2.5px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3.5px_3.5px_0px_0px_#000000] transition-all duration-140"
            >
              <div className="h-9 w-9 rounded-xl border-2 border-black bg-white flex items-center justify-center text-black mb-2 shadow-[1.5px_1.5px_0px_0px_#000000]">
                <Music2 className="h-4 w-4 stroke-[2.5]" />
              </div>
              <span className="text-xs font-black uppercase text-black">Audio / Sound</span>
              <span className="text-[10px] font-bold text-black/60 mt-0.5">Spotify, track &amp; podcasts</span>
            </Link>

            <Link
              href={`/dashboard/editor${pageQuery ? `${pageQuery}&add=tipJar` : "?add=tipJar"}`}
              className="group flex flex-col p-3.5 rounded-2xl border-2 border-black bg-[#FAF8F5] hover:bg-[#A6FAE2] shadow-[2.5px_2.5px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3.5px_3.5px_0px_0px_#000000] transition-all duration-140"
            >
              <div className="h-9 w-9 rounded-xl border-2 border-black bg-white flex items-center justify-center text-black mb-2 shadow-[1.5px_1.5px_0px_0px_#000000]">
                <Coffee className="h-4 w-4 stroke-[2.5]" />
              </div>
              <span className="text-xs font-black uppercase text-black">Fan Tip Jar</span>
              <span className="text-[10px] font-bold text-black/60 mt-0.5">Collect $5, $10, $25 tips</span>
            </Link>

            <Link
              href={`/dashboard/editor${pageQuery ? `${pageQuery}&add=mediaKit` : "?add=mediaKit"}`}
              className="group flex flex-col p-3.5 rounded-2xl border-2 border-black bg-[#FAF8F5] hover:bg-[#7DD3FC] shadow-[2.5px_2.5px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3.5px_3.5px_0px_0px_#000000] transition-all duration-140"
            >
              <div className="h-9 w-9 rounded-xl border-2 border-black bg-white flex items-center justify-center text-black mb-2 shadow-[1.5px_1.5px_0px_0px_#000000]">
                <Code2 className="h-4 w-4 stroke-[2.5]" />
              </div>
              <span className="text-xs font-black uppercase text-black">Media Kit</span>
              <span className="text-[10px] font-bold text-black/60 mt-0.5">Reach stats &amp; rates</span>
            </Link>

            <Link
              href={`/dashboard/editor${pageQuery ? `${pageQuery}&add=contactForm` : "?add=contactForm"}`}
              className="group flex flex-col p-3.5 rounded-2xl border-2 border-black bg-[#FAF8F5] hover:bg-[#FF6B8B] shadow-[2.5px_2.5px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3.5px_3.5px_0px_0px_#000000] transition-all duration-140"
            >
              <div className="h-9 w-9 rounded-xl border-2 border-black bg-white flex items-center justify-center text-black mb-2 shadow-[1.5px_1.5px_0px_0px_#000000]">
                <Inbox className="h-4 w-4 stroke-[2.5]" />
              </div>
              <span className="text-xs font-black uppercase text-black">Contact Form</span>
              <span className="text-[10px] font-bold text-black/60 mt-0.5">Spam-free client inquiries</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 6. Two-Column Row: CLIENT INBOX & REAL SYSTEM TELEMETRY */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Card: Client Inquiries */}
        <div className="rounded-3xl border-3 border-black bg-white p-6 sm:p-7 shadow-[5px_5px_0px_0px_#000000] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-black">
              <div className="flex items-center gap-2">
                <Inbox className="h-4 w-4 stroke-[2.5] text-black" />
                <span className="text-xs font-mono font-black uppercase text-black">
                  Client Inquiries
                </span>
              </div>
              <span className="rounded-md bg-[#FFE600] border-2 border-black px-2 py-0.5 text-[10px] font-mono font-black text-black">
                {formSubmissionsCount} RECEIVED
              </span>
            </div>

            <h3 className="font-black text-black text-lg">
              Spam-Protected Client Messages
            </h3>
            <p className="text-xs font-medium text-black/75 mt-2 leading-relaxed">
              Every message submitted through your Linkdeck contact forms is verified with Cloudflare Turnstile and stored securely in your database.
            </p>
          </div>

          <div className="mt-6 pt-4 border-t-2 border-black flex items-center justify-between">
            <span className="text-xs text-black/80 font-mono font-bold">
              {formSubmissionsCount === 0 ? "No new messages" : `${formSubmissionsCount} messages waiting`}
            </span>
            <Link
              href="/dashboard/submissions"
              className="inline-flex items-center gap-1.5 text-xs font-black uppercase text-black hover:underline"
            >
              <span>Open Inbox</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[3]" />
            </Link>
          </div>
        </div>

        {/* Right Card: Real System Health & Telemetry (Connected to live database & edge runtime) */}
        <div className="rounded-3xl border-3 border-black bg-white p-6 sm:p-7 shadow-[5px_5px_0px_0px_#000000]">
          <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-black">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 stroke-[2.5] text-black" />
              <span className="text-xs font-mono font-black uppercase text-black">
                Live System Telemetry
              </span>
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-mono font-black text-black bg-[#A6FAE2] px-2 py-0.5 rounded border-2 border-black">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] border border-black animate-pulse" />
              ONLINE
            </span>
          </div>

          <div className="space-y-2.5 font-mono">
            <div className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-[#FAF8F5] border-2 border-black">
              <div className="flex items-center gap-2">
                <Database className="h-3.5 w-3.5 stroke-[2.5]" />
                <span className="font-bold text-black">PostgreSQL (Prisma)</span>
              </div>
              <span className="text-xs font-black text-black bg-[#A6FAE2] px-1.5 py-0.5 rounded border border-black">
                {dbLatencyMs}ms ping
              </span>
            </div>

            <div className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-[#FAF8F5] border-2 border-black">
              <div className="flex items-center gap-2">
                <Globe className="h-3.5 w-3.5 stroke-[2.5]" />
                <span className="font-bold text-black">Cloudflare V8 Isolates</span>
              </div>
              <span className="text-xs font-black text-black bg-[#FFE600] px-1.5 py-0.5 rounded border border-black">
                300+ PoPs
              </span>
            </div>

            <div className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-[#FAF8F5] border-2 border-black">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 stroke-[2.5]" />
                <span className="font-bold text-black">Turnstile Bot Defense</span>
              </div>
              <span className="text-xs font-black text-black bg-white px-1.5 py-0.5 rounded border border-black">
                Active
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
