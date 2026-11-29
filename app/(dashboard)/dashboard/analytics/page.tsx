import { requireUser } from "@/modules/auth/user";
import { db } from "@/lib/db";
import { AnalyticsChart } from "@/components/analytics/analytics-chart";
import { AnalyticsExportButton } from "@/components/analytics/analytics-export-button";
import { topBreakdown } from "@/modules/analytics/attribution";
import {
  BarChart3,
  Eye,
  MousePointerClick,
  Users,
  ExternalLink,
  Globe,
  Smartphone,
  Share2,
} from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

const ALLOWED_RANGES = new Set(["7", "30", "90"]);

export default async function AnalyticsPage({
  searchParams,
}: {
  searchParams?: Promise<{ pageId?: string; range?: string }>;
}) {
  const auth = await requireUser();
  const resolved = searchParams ? await searchParams : {};
  const rangeStr = ALLOWED_RANGES.has(resolved?.range || "") ? resolved!.range! : "30";
  const rangeDays = Number(rangeStr);

  const pages = await db.page.findMany({
    where: { user_id: auth.dbUser.id },
    orderBy: [{ is_primary: "desc" }, { created_at: "asc" }],
    include: {
      widgets: {
        orderBy: { position: "asc" },
      },
    },
  });

  const page =
    (resolved?.pageId && pages.find((p) => p.id === resolved.pageId)) || pages[0];

  if (!page) {
    return (
      <div className="rounded-xl border border-dashed border-border p-12 text-center">
        <h2 className="text-base font-medium text-foreground">No page found</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Create and publish your page first to start tracking visitor analytics.
        </p>
      </div>
    );
  }

  const sinceDate = new Date();
  sinceDate.setDate(sinceDate.getDate() - rangeDays);

  const events = await db.analyticsEvent.findMany({
    where: {
      page_id: page.id,
      created_at: { gte: sinceDate },
    },
    orderBy: { created_at: "asc" },
  });

  const viewEvents = events.filter((e) => e.event_type === "view");
  const clickEvents = events.filter((e) => e.event_type === "click");
  const totalViews = viewEvents.length;
  const totalClicks = clickEvents.length;
  const estimatedUniques = new Set(
    events.filter((e) => e.visitor_identifier).map((e) => e.visitor_identifier)
  ).size;
  const ctr = totalViews > 0 ? ((totalClicks / totalViews) * 100).toFixed(1) : "0.0";

  // Build daily time-series (up to 14 or 30 days depending on range, always readable)
  const chartDays = Math.min(rangeDays, 14);
  const chartBuckets: { dateStr: string; label: string }[] = [];
  for (let i = chartDays - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    chartBuckets.push({
      dateStr: d.toISOString().slice(0, 10),
      label: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    });
  }

  const chartData = chartBuckets.map(({ dateStr, label }) => {
    const dayEvents = events.filter(
      (e) => new Date(e.created_at).toISOString().slice(0, 10) === dateStr
    );
    return {
      date: label,
      views: dayEvents.filter((e) => e.event_type === "view").length,
      clicks: dayEvents.filter((e) => e.event_type === "click").length,
    };
  });

  const topReferrers = topBreakdown(
    viewEvents.map((e) => e.referrer_domain),
    "Direct / None"
  );
  const topUtms = topBreakdown(
    viewEvents.map((e) => e.utm_source),
    "No UTM"
  );
  const topCountries = topBreakdown(
    viewEvents.map((e) => e.country),
    "Unknown"
  );
  const topDevices = topBreakdown(
    viewEvents.map((e) => e.device_type),
    "desktop"
  );

  // Per-item & per-widget click performance
  const widgetClickCounts: Record<string, number> = {};
  const itemClickCounts = new Map<string, { label: string; url: string; clicks: number }>();

  for (const e of clickEvents) {
    if (e.widget_id) {
      widgetClickCounts[e.widget_id] = (widgetClickCounts[e.widget_id] || 0) + 1;
    }
    if (e.item_label || e.target_url) {
      const key = `${e.item_label || "Link"}::${e.target_url || ""}`;
      const existing = itemClickCounts.get(key);
      if (existing) {
        existing.clicks += 1;
      } else {
        itemClickCounts.set(key, {
          label: e.item_label || e.target_url || "Link",
          url: e.target_url || "",
          clicks: 1,
        });
      }
    }
  }

  const linkPerformance = page.widgets
    .filter((w) =>
      ["linkButton", "projectCard", "linkGroup", "socialLinks", "booking", "digitalProduct", "tipJar"].includes(w.type)
    )
    .map((w) => {
      const content = (w.content as Record<string, unknown>) || {};
      const title =
        (content.title as string) ||
        (content.groupTitle as string) ||
        (content.text as string) ||
        w.type;
      const url = (content.url as string) || (content.bookingUrl as string) || "";
      return {
        id: w.id,
        title,
        url,
        type: w.type,
        clicks: widgetClickCounts[w.id] || 0,
      };
    })
    .sort((a, b) => b.clicks - a.clicks);

  const itemPerformance = Array.from(itemClickCounts.values()).sort(
    (a, b) => b.clicks - a.clicks
  );

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-8 text-black">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b-2 border-black pb-6">
        <div>
          <div className="inline-flex items-center gap-2 border-2 border-black bg-[#FFE600] px-3 py-0.5 text-xs font-black uppercase tracking-wider text-black shadow-[2px_2px_0px_#000] mb-2">
            <BarChart3 className="h-3.5 w-3.5 stroke-[2.5]" />
            <span>Live Privacy &amp; Attribution Telemetry</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-black font-display uppercase">
            Analytics &amp; Traffic
          </h1>
          <p className="text-sm font-medium text-neutral-700 mt-1">
            Performance &amp; attribution for{" "}
            <span className="font-mono font-bold text-black bg-[#A6FAE2] px-1.5 py-0.5 border border-black">
              @{page.username}
            </span>{" "}
            over the last {rangeDays} days.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex border-2 border-black bg-white p-0.5 shadow-[2px_2px_0px_#000]">
            {(["7", "30", "90"] as const).map((r) => (
              <Link
                key={r}
                href={`/dashboard/analytics?pageId=${encodeURIComponent(page.id)}&range=${r}`}
                className={`px-2.5 py-1 text-xs font-mono font-black uppercase ${
                  rangeStr === r ? "bg-[#FFE600] text-black" : "text-black/60 hover:text-black"
                }`}
              >
                {r}d
              </Link>
            ))}
          </div>

          <AnalyticsExportButton
            username={page.username}
            rows={events.map((e) => ({
              created_at: e.created_at.toISOString(),
              event_type: e.event_type,
              item_label: e.item_label || "",
              target_url: e.target_url || "",
              referrer_domain: e.referrer_domain || "",
              utm_source: e.utm_source || "",
              country: e.country || "",
              device_type: e.device_type || "",
            }))}
          />

          <Link
            href={`/${page.username}`}
            target="_blank"
            className="inline-flex items-center gap-2 border-2 border-black bg-white px-4 py-2 text-xs font-black uppercase tracking-wider text-black shadow-[3px_3px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-140"
          >
            <span>Live</span>
            <ExternalLink className="h-3.5 w-3.5 stroke-[2.5]" />
          </Link>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="border-3 border-black bg-white p-5 shadow-[4px_4px_0px_#000]">
          <div className="flex items-center justify-between">
            <span className="border border-black bg-[#FFE600] px-2 py-0.5 text-[10px] font-mono font-black uppercase">
              Total Views
            </span>
            <Eye className="h-4 w-4 stroke-[2.5]" />
          </div>
          <div className="mt-4 text-3xl font-black font-mono tabular-nums">{totalViews.toLocaleString()}</div>
        </div>

        <div className="border-3 border-black bg-white p-5 shadow-[4px_4px_0px_#000]">
          <div className="flex items-center justify-between">
            <span className="border border-black bg-[#A6FAE2] px-2 py-0.5 text-[10px] font-mono font-black uppercase">
              Uniques
            </span>
            <Users className="h-4 w-4 stroke-[2.5]" />
          </div>
          <div className="mt-4 text-3xl font-black font-mono tabular-nums">{estimatedUniques.toLocaleString()}</div>
        </div>

        <div className="border-3 border-black bg-white p-5 shadow-[4px_4px_0px_#000]">
          <div className="flex items-center justify-between">
            <span className="border border-black bg-[#7DD3FC] px-2 py-0.5 text-[10px] font-mono font-black uppercase">
              Link Clicks
            </span>
            <MousePointerClick className="h-4 w-4 stroke-[2.5]" />
          </div>
          <div className="mt-4 text-3xl font-black font-mono tabular-nums">{totalClicks.toLocaleString()}</div>
        </div>

        <div className="border-3 border-black bg-white p-5 shadow-[4px_4px_0px_#000]">
          <div className="flex items-center justify-between">
            <span className="border border-black bg-[#FF6B8B] px-2 py-0.5 text-[10px] font-mono font-black uppercase text-white">
              CTR
            </span>
            <BarChart3 className="h-4 w-4 stroke-[2.5]" />
          </div>
          <div className="mt-4 text-3xl font-black font-mono tabular-nums">{ctr}%</div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="border-3 border-black bg-white p-6 shadow-[5px_5px_0px_#000]">
        <div className="border-b-2 border-black pb-4 mb-4">
          <h2 className="text-base font-black uppercase tracking-wide">
            {chartDays}-Day Traffic Trend
          </h2>
        </div>
        <AnalyticsChart data={chartData} />
      </div>

      {/* Attribution Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Top Referrers", icon: Share2, rows: topReferrers },
          { title: "UTM Sources", icon: BarChart3, rows: topUtms },
          { title: "Countries", icon: Globe, rows: topCountries },
          { title: "Devices", icon: Smartphone, rows: topDevices },
        ].map(({ title, icon: Icon, rows }) => (
          <div key={title} className="border-3 border-black bg-white p-5 shadow-[4px_4px_0px_#000] space-y-3">
            <div className="flex items-center gap-2 border-b-2 border-black pb-2">
              <Icon className="h-4 w-4 stroke-[2.5]" />
              <h3 className="text-xs font-black uppercase tracking-wider">{title}</h3>
            </div>
            {rows.length === 0 ? (
              <p className="text-xs font-mono text-neutral-500">No data yet</p>
            ) : (
              <div className="space-y-2">
                {rows.map((r) => (
                  <div key={r.label} className="flex items-center justify-between text-xs font-mono">
                    <span className="truncate pr-2 font-bold">{r.label}</span>
                    <span className="border border-black bg-[#FAF8F5] px-1.5 py-0.5 font-black">
                      {r.count}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Per-Item & Per-Widget Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="border-3 border-black bg-white p-6 shadow-[5px_5px_0px_#000]">
          <div className="border-b-2 border-black pb-3 mb-3">
            <h2 className="text-base font-black uppercase tracking-wide">
              Widget Performance
            </h2>
          </div>
          {linkPerformance.length === 0 ? (
            <p className="text-xs font-mono text-neutral-500">No interactive widgets yet.</p>
          ) : (
            <div className="divide-y-2 divide-black">
              {linkPerformance.map((link) => (
                <div key={link.id} className="flex items-center justify-between py-3 gap-3">
                  <div className="min-w-0">
                    <span className="border border-black bg-black text-white px-1.5 py-0.5 text-[9px] font-mono uppercase mr-2">
                      {link.type}
                    </span>
                    <span className="text-xs font-bold">{link.title}</span>
                  </div>
                  <span className="border-2 border-black bg-[#FFE600] px-2 py-0.5 text-xs font-mono font-black shrink-0">
                    {link.clicks}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-3 border-black bg-white p-6 shadow-[5px_5px_0px_#000]">
          <div className="border-b-2 border-black pb-3 mb-3">
            <h2 className="text-base font-black uppercase tracking-wide">
              Individual Link Item Clicks
            </h2>
          </div>
          {itemPerformance.length === 0 ? (
            <p className="text-xs font-mono text-neutral-500">
              Individual link &amp; social item clicks will appear here.
            </p>
          ) : (
            <div className="divide-y-2 divide-black">
              {itemPerformance.map((item, idx) => (
                <div key={`${item.label}-${idx}`} className="flex items-center justify-between py-3 gap-3">
                  <div className="min-w-0">
                    <div className="text-xs font-bold truncate">{item.label}</div>
                    {item.url && (
                      <div className="text-[11px] font-mono text-neutral-500 truncate">{item.url}</div>
                    )}
                  </div>
                  <span className="border-2 border-black bg-[#A6FAE2] px-2 py-0.5 text-xs font-mono font-black shrink-0">
                    {item.clicks}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
