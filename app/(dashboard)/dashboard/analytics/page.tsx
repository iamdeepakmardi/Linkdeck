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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-medium tracking-tight text-foreground font-display">
            Analytics
          </h1>
          <p className="text-[15px] text-theme-text-muted mt-1.5">
            Privacy-conscious performance metrics for @{page.username} over the
            last 30 days.
          </p>
        </div>
        <Link
          href={`/${page.username}`}
          target="_blank"
          className="inline-flex items-center gap-1.5 self-start rounded-lg border border-border bg-theme-bg-subtle px-3 py-1.5 text-xs font-medium text-foreground hover:bg-border/60 transition duration-140 ease-out"
        >
          View Live Page
          <ExternalLink className="h-3 w-3 text-theme-text-muted" />
        </Link>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-border bg-theme-bg-subtle/40 p-5 hover:border-foreground/30 transition-colors duration-140 ease-out">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-theme-text-muted">
              Total Views
            </span>
            <Eye className="h-4 w-4 text-theme-text-muted" />
          </div>
          <div className="mt-3 text-[32px] font-medium tabular-nums text-foreground leading-none">
            {totalViews.toLocaleString()}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-theme-bg-subtle/40 p-5 hover:border-foreground/30 transition-colors duration-140 ease-out">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-theme-text-muted">
              Unique Visitors
            </span>
            <Users className="h-4 w-4 text-theme-text-muted" />
          </div>
          <div className="mt-3 text-[32px] font-medium tabular-nums text-foreground leading-none">
            {estimatedUniques.toLocaleString()}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-theme-bg-subtle/40 p-5 hover:border-foreground/30 transition-colors duration-140 ease-out">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-theme-text-muted">
              Total Clicks
            </span>
            <MousePointerClick className="h-4 w-4 text-theme-text-muted" />
          </div>
          <div className="mt-3 text-[32px] font-medium tabular-nums text-foreground leading-none">
            {totalClicks.toLocaleString()}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-theme-bg-subtle/40 p-5 hover:border-foreground/30 transition-colors duration-140 ease-out">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-theme-text-muted">
              Click-Through Rate
            </span>
            <BarChart3 className="h-4 w-4 text-theme-text-muted" />
          </div>
          <div className="mt-3 text-[32px] font-medium tabular-nums text-foreground leading-none">
            {ctr}%
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="rounded-xl border border-border bg-theme-bg-subtle/40 p-6 hover:border-foreground/30 transition-colors duration-140 ease-out">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-medium text-foreground">
              Traffic Trend
            </h2>
            <p className="text-xs text-theme-text-muted mt-0.5">
              Views and clicks for the past 7 days
            </p>
          </div>
        </div>
        <AnalyticsChart data={chartData} />
      </div>

      {/* Link Performance Table */}
      <div className="rounded-xl border border-border bg-theme-bg-subtle/40 p-6 hover:border-foreground/30 transition-colors duration-140 ease-out">
        <h2 className="text-sm font-medium text-foreground">
          Link Performance
        </h2>
        <p className="text-xs text-muted-foreground mt-0.5">
          Interaction breakdown by link and project widget
        </p>

        {linkPerformance.length === 0 ? (
          <div className="mt-6 rounded-lg border border-dashed border-border py-8 text-center text-xs text-muted-foreground">
            No link buttons or interactive items configured on this page yet.
          </div>
        ) : (
          <div className="mt-4 divide-y divide-border">
            {linkPerformance.map((link) => (
              <div
                key={link.id}
                className="flex items-center justify-between py-3"
              >
                <div className="min-w-0 pr-4">
                  <p className="truncate text-sm font-medium text-foreground">
                    {link.title}
                  </p>
                  {link.url && (
                    <p className="truncate text-xs text-muted-foreground">
                      {link.url}
                    </p>
                  )}
                </div>
                <div className="text-right shrink-0">
                  <span className="text-sm font-semibold text-foreground">
                    {link.clicks.toLocaleString()}
                  </span>
                  <span className="text-xs text-muted-foreground ml-1.5">
                    clicks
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
