"use client";

import React from "react";
import { Download } from "lucide-react";
import { escapeCsvCell } from "@/modules/billing/dodopayments";

export interface AnalyticsCsvRow {
  created_at: string;
  event_type: string;
  item_label: string;
  target_url: string;
  referrer_domain: string;
  utm_source: string;
  country: string;
  device_type: string;
}

export function AnalyticsExportButton({
  username,
  rows,
}: {
  username: string;
  rows: AnalyticsCsvRow[];
}) {
  const handleExport = () => {
    const headers = [
      "Timestamp",
      "Event Type",
      "Link / Label",
      "Target URL",
      "Referrer",
      "UTM Source",
      "Country",
      "Device",
    ];
    const csvLines = [
      headers.map(escapeCsvCell).join(","),
      ...rows.map((r) =>
        [
          r.created_at,
          r.event_type,
          r.item_label,
          r.target_url,
          r.referrer_domain,
          r.utm_source,
          r.country,
          r.device_type,
        ]
          .map(escapeCsvCell)
          .join(",")
      ),
    ];

    const blob = new Blob([csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const href = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = href;
    a.download = `linkdeck-${username}-analytics.csv`;
    a.click();
    URL.revokeObjectURL(href);
  };

  return (
    <button
      type="button"
      onClick={handleExport}
      className="inline-flex items-center gap-1.5 border-2 border-black bg-[#FFE600] px-3.5 py-2 text-xs font-black uppercase tracking-wider text-black shadow-[3px_3px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-pointer"
    >
      <Download className="h-3.5 w-3.5 stroke-[2.5]" />
      <span>Export CSV</span>
    </button>
  );
}
