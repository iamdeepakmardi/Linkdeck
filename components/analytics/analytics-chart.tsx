"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface DailyMetric {
  date: string;
  views: number;
  clicks: number;
}

interface AnalyticsChartProps {
  data: DailyMetric[];
}

export function AnalyticsChart({ data }: AnalyticsChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center border-2 border-dashed border-black bg-[#FAF8F5] text-xs font-mono font-bold text-black">
        No traffic data recorded for this period yet.
      </div>
    );
  }

  return (
    <div className="h-72 w-full pt-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          <defs>
            <linearGradient id="viewsGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#7C3AED" stopOpacity={0.0} />
            </linearGradient>
            <linearGradient id="clicksGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#059669" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#059669" stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e5e5" />
          <XAxis
            dataKey="date"
            tickLine={false}
            axisLine={{ stroke: "#000000", strokeWidth: 1.5 }}
            tick={{ fontSize: 11, fill: "#000000", fontFamily: "monospace", fontWeight: 600 }}
            dy={8}
          />
          <YAxis
            tickLine={false}
            axisLine={{ stroke: "#000000", strokeWidth: 1.5 }}
            tick={{ fontSize: 11, fill: "#000000", fontFamily: "monospace", fontWeight: 600 }}
            allowDecimals={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#ffffff",
              border: "2px solid #000000",
              borderRadius: "0px",
              boxShadow: "4px 4px 0px #000000",
              fontSize: "12px",
              color: "#000000",
              fontWeight: 600,
            }}
            labelStyle={{ fontWeight: 800, color: "#000000", marginBottom: "4px", textTransform: "uppercase" }}
            itemStyle={{ color: "#000000", padding: "2px 0", fontWeight: 600 }}
          />
          <Area
            type="monotone"
            dataKey="views"
            name="Page Views"
            stroke="#7C3AED"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#viewsGradient)"
          />
          <Area
            type="monotone"
            dataKey="clicks"
            name="Link Clicks"
            stroke="#059669"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#clicksGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
