import { requireUser } from "@/modules/auth/user";
import { db } from "@/lib/db";
import { AnalyticsChart } from "@/components/analytics/analytics-chart";
import {
  BarChart3,
  Eye,
  MousePointerClick,
  Users,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AnalyticsPage() {
  const auth = await requireUser();

  const page = await db.page.findFirst({
    where: { user_id: auth.dbUser.id },
    include: {
      widgets: {
        orderBy: { position: "asc" },
      },
    },
  });

  if (!page) {
    return (
      <div className="rounded-xl border border-dashed border-border p-12 text-center">
        <h2 className="text-base font-medium text-foreground">No page found</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Create and publish your page first to start tracking visitor
          analytics.
        </p>
      </div>
    );
  }

  // Fetch recent analytics events (last 30 days)
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const events = await db.analyticsEvent.findMany({
    where: {
      page_id: page.id,
      created_at: { gte: thirtyDaysAgo },
    },
    orderBy: { created_at: "asc" },
  });

  // Calculate high-level aggregates
  const totalViews = events.filter((e) => e.event_type === "view").length;
  const totalClicks = events.filter((e) => e.event_type === "click").length;
  const uniqueVisitorSet = new Set(
    events.filter((e) => e.visitor_identifier).map((e) => e.visitor_identifier),
  );
  const estimatedUniques = uniqueVisitorSet.size;
  const ctr =
    totalViews > 0 ? ((totalClicks / totalViews) * 100).toFixed(1) : "0.0";

  // Build daily time-series for the past 7 days
  const last7Days: { dateStr: string; label: string }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    last7Days.push({ dateStr, label });
  }

  const chartData = last7Days.map(({ dateStr, label }) => {
    const dayEvents = events.filter(
      (e) => new Date(e.created_at).toISOString().slice(0, 10) === dateStr,
    );
    const views = dayEvents.filter((e) => e.event_type === "view").length;
    const clicks = dayEvents.filter((e) => e.event_type === "click").length;
    return {
      date: label,
      views,
      clicks,
    };
  });

  // Compute clicks per widget/link
  const widgetClickCounts: Record<string, number> = {};
  for (const e of events) {
    if (e.event_type === "click" && e.widget_id) {
      widgetClickCounts[e.widget_id] =
        (widgetClickCounts[e.widget_id] || 0) + 1;
    }
  }

  const linkPerformance = page.widgets
    .filter((w) => ["linkButton", "projectCard", "linkGroup"].includes(w.type))
    .map((w) => {
      const content = (w.content as Record<string, unknown>) || {};
      const title =
        (content.title as string) ||
        (content.text as string) ||
        "Untitled Link";
      const url = (content.url as string) || (content.link as string) || "";
      const clicks = widgetClickCounts[w.id] || 0;
      return {
        id: w.id,
        title,
        url,
        type: w.type,
        clicks,
      };
    })
    .sort((a, b) => b.clicks - a.clicks);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b-2 border-black pb-6">
        <div>
          <div className="inline-flex items-center gap-2 border-2 border-black bg-[#FFE600] px-3 py-0.5 text-xs font-black uppercase tracking-wider text-black shadow-[2px_2px_0px_#000] mb-2">
            <BarChart3 className="h-3.5 w-3.5 stroke-[2.5]" />
            <span>Live Privacy Telemetry</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-black font-display uppercase">
            Analytics & Traffic
          </h1>
          <p className="text-sm font-medium text-neutral-700 mt-1">
            Privacy-conscious performance metrics for{" "}
            <span className="font-mono font-bold text-black bg-[#A6FAE2] px-1.5 py-0.5 border border-black">
              @{page.username}
            </span>{" "}
            over the last 30 days.
          </p>
        </div>
        <Link
          href={`/${page.username}`}
          target="_blank"
          className="inline-flex items-center gap-2 self-start border-2 border-black bg-white px-4 py-2 text-xs font-black uppercase tracking-wider text-black shadow-[3px_3px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-140"
        >
          <span>View Live Page</span>
          <ExternalLink className="h-3.5 w-3.5 stroke-[2.5]" />
        </Link>
      </div>

      {/* Metric Cards - Neo-Brutalist Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Views */}
        <div className="border-3 border-black bg-white p-5 shadow-[4px_4px_0px_#000] transition-all hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[6px_6px_0px_#000]">
          <div className="flex items-center justify-between">
            <span className="border border-black bg-[#FFE600] px-2 py-0.5 text-[10px] font-mono font-black uppercase tracking-wider text-black">
              Total Views
            </span>
            <div className="flex h-7 w-7 items-center justify-center border-2 border-black bg-[#FAF8F5]">
              <Eye className="h-4 w-4 text-black stroke-[2.5]" />
            </div>
          </div>
          <div className="mt-4 text-3xl font-black font-mono tabular-nums text-black leading-none">
            {totalViews.toLocaleString()}
          </div>
          <p className="mt-2 text-[11px] font-medium text-neutral-600">
            Recorded page impressions
          </p>
        </div>

        {/* Unique Visitors */}
        <div className="border-3 border-black bg-white p-5 shadow-[4px_4px_0px_#000] transition-all hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[6px_6px_0px_#000]">
          <div className="flex items-center justify-between">
            <span className="border border-black bg-[#A6FAE2] px-2 py-0.5 text-[10px] font-mono font-black uppercase tracking-wider text-black">
              Uniques
            </span>
            <div className="flex h-7 w-7 items-center justify-center border-2 border-black bg-[#FAF8F5]">
              <Users className="h-4 w-4 text-black stroke-[2.5]" />
            </div>
          </div>
          <div className="mt-4 text-3xl font-black font-mono tabular-nums text-black leading-none">
            {estimatedUniques.toLocaleString()}
          </div>
          <p className="mt-2 text-[11px] font-medium text-neutral-600">
            Distinct visitor sessions
          </p>
        </div>

        {/* Total Clicks */}
        <div className="border-3 border-black bg-white p-5 shadow-[4px_4px_0px_#000] transition-all hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[6px_6px_0px_#000]">
          <div className="flex items-center justify-between">
            <span className="border border-black bg-[#7DD3FC] px-2 py-0.5 text-[10px] font-mono font-black uppercase tracking-wider text-black">
              Link Clicks
            </span>
            <div className="flex h-7 w-7 items-center justify-center border-2 border-black bg-[#FAF8F5]">
              <MousePointerClick className="h-4 w-4 text-black stroke-[2.5]" />
            </div>
          </div>
          <div className="mt-4 text-3xl font-black font-mono tabular-nums text-black leading-none">
            {totalClicks.toLocaleString()}
          </div>
          <p className="mt-2 text-[11px] font-medium text-neutral-600">
            Total button interactions
          </p>
        </div>

        {/* CTR */}
        <div className="border-3 border-black bg-white p-5 shadow-[4px_4px_0px_#000] transition-all hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[6px_6px_0px_#000]">
          <div className="flex items-center justify-between">
            <span className="border border-black bg-[#FF6B8B] px-2 py-0.5 text-[10px] font-mono font-black uppercase tracking-wider text-white">
              Conversion
            </span>
            <div className="flex h-7 w-7 items-center justify-center border-2 border-black bg-[#FAF8F5]">
              <BarChart3 className="h-4 w-4 text-black stroke-[2.5]" />
            </div>
          </div>
          <div className="mt-4 text-3xl font-black font-mono tabular-nums text-black leading-none">
            {ctr}%
          </div>
          <p className="mt-2 text-[11px] font-medium text-neutral-600">
            Click-through rate (CTR)
          </p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="border-3 border-black bg-white p-6 shadow-[5px_5px_0px_#000]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b-2 border-black pb-4 mb-4">
          <div>
            <h2 className="text-base font-black uppercase tracking-wide text-black">
              7-Day Traffic Trend
            </h2>
            <p className="text-xs font-medium text-neutral-600 mt-0.5">
              Daily breakdown of page views and link clicks
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs font-bold font-mono">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 border border-black bg-[#7C3AED]" />
              <span className="text-black">Views</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 border border-black bg-[#059669]" />
              <span className="text-black">Clicks</span>
            </div>
          </div>
        </div>
        <AnalyticsChart data={chartData} />
      </div>

      {/* Link Performance Table */}
      <div className="border-3 border-black bg-white p-6 shadow-[5px_5px_0px_#000]">
        <div className="border-b-2 border-black pb-4">
          <h2 className="text-base font-black uppercase tracking-wide text-black">
            Link & Widget Performance
          </h2>
          <p className="text-xs font-medium text-neutral-600 mt-0.5">
            Real interaction counts per active link and project button
          </p>
        </div>

        {linkPerformance.length === 0 ? (
          <div className="mt-6 border-2 border-dashed border-black bg-[#FAF8F5] py-8 text-center text-xs font-bold text-neutral-600">
            No link buttons or interactive items configured on this page yet.
          </div>
        ) : (
          <div className="mt-4 divide-y-2 divide-black">
            {linkPerformance.map((link) => (
              <div
                key={link.id}
                className="flex items-center justify-between py-3.5 hover:bg-[#FAF8F5] px-2 transition-colors duration-140"
              >
                <div className="min-w-0 pr-4">
                  <div className="flex items-center gap-2">
                    <span className="border border-black bg-black text-white px-1.5 py-0.5 text-[9px] font-mono font-bold uppercase">
                      {link.type}
                    </span>
                    <p className="truncate text-sm font-bold text-black">
                      {link.title}
                    </p>
                  </div>
                  {link.url && (
                    <p className="truncate text-xs font-mono text-neutral-500 mt-0.5">
                      {link.url}
                    </p>
                  )}
                </div>
                <div className="text-right shrink-0">
                  <span className="border-2 border-black bg-[#FFE600] px-2.5 py-1 text-sm font-black font-mono text-black shadow-[2px_2px_0px_#000]">
                    {link.clicks.toLocaleString()}{" "}
                    <span className="text-[10px] font-sans font-bold uppercase">
                      clicks
                    </span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
