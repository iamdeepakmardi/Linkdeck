"use client";

import React, { useState } from "react";
import { Download, Mail, ShoppingBag, Users } from "lucide-react";
import { escapeCsvCell } from "@/modules/billing/dodopayments";

export interface SubscriberRow {
  id: string;
  email: string;
  name: string | null;
  status: string;
  created_at: string;
}

export interface OrderRow {
  id: string;
  buyer_email: string;
  buyer_name: string | null;
  amount_cents: number;
  currency: string;
  status: string;
  note: string | null;
  created_at: string;
}

export function AudienceTable({
  subscribers,
  orders,
  username,
}: {
  subscribers: SubscriberRow[];
  orders: OrderRow[];
  username: string;
}) {
  const [tab, setTab] = useState<"subscribers" | "orders">("subscribers");
  const [search, setSearch] = useState("");

  const filteredSubs = subscribers.filter(
    (s) =>
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      (s.name || "").toLowerCase().includes(search.toLowerCase())
  );

  const filteredOrders = orders.filter(
    (o) =>
      o.buyer_email.toLowerCase().includes(search.toLowerCase()) ||
      (o.buyer_name || "").toLowerCase().includes(search.toLowerCase())
  );

  const handleExportCsv = () => {
    const rows =
      tab === "subscribers"
        ? [
            ["Email", "Name", "Status", "Subscribed At"],
            ...filteredSubs.map((s) => [s.email, s.name || "", s.status, s.created_at]),
          ]
        : [
            ["Buyer Email", "Buyer Name", "Amount", "Currency", "Status", "Note", "Created At"],
            ...filteredOrders.map((o) => [
              o.buyer_email,
              o.buyer_name || "",
              (o.amount_cents / 100).toFixed(2),
              o.currency,
              o.status,
              o.note || "",
              o.created_at,
            ]),
          ];

    const csv = rows.map((r) => r.map(escapeCsvCell).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const href = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = href;
    a.download = `linkdeck-${username}-${tab}.csv`;
    a.click();
    URL.revokeObjectURL(href);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-black pb-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTab("subscribers")}
            className={`inline-flex items-center gap-2 border-2 border-black px-4 py-1.5 text-xs font-black uppercase cursor-pointer ${
              tab === "subscribers"
                ? "bg-[#FFE600] shadow-[2px_2px_0px_#000]"
                : "bg-white hover:bg-[#FAF8F5]"
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            <span>Subscribers ({subscribers.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("orders")}
            className={`inline-flex items-center gap-2 border-2 border-black px-4 py-1.5 text-xs font-black uppercase cursor-pointer ${
              tab === "orders"
                ? "bg-[#A6FAE2] shadow-[2px_2px_0px_#000]"
                : "bg-white hover:bg-[#FAF8F5]"
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Tips &amp; Orders ({orders.length})</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by email or name..."
            className="border-2 border-black bg-white px-3 py-1.5 text-xs font-mono text-black focus:outline-none"
          />
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 border-2 border-black bg-white px-3.5 py-1.5 text-xs font-black uppercase shadow-[2px_2px_0px_#000] hover:bg-[#FFE600] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>CSV</span>
          </button>
        </div>
      </div>

      {tab === "subscribers" ? (
        filteredSubs.length === 0 ? (
          <div className="border-3 border-dashed border-black bg-[#FAF8F5] p-12 text-center">
            <Mail className="mx-auto h-8 w-8 mb-2" />
            <p className="text-xs font-bold font-mono text-neutral-600">
              No newsletter subscribers yet. Add the Newsletter Capture widget to grow your list.
            </p>
          </div>
        ) : (
          <div className="border-3 border-black bg-white shadow-[5px_5px_0px_#000] divide-y-2 divide-black">
            {filteredSubs.map((s) => (
              <div key={s.id} className="flex items-center justify-between px-5 py-3.5 text-xs">
                <div>
                  <div className="font-mono font-bold text-black">{s.email}</div>
                  {s.name && <div className="text-neutral-600 mt-0.5">{s.name}</div>}
                </div>
                <div className="flex items-center gap-3">
                  <span className="border border-black bg-[#A6FAE2] px-2 py-0.5 text-[10px] font-mono font-black uppercase">
                    {s.status}
                  </span>
                  <span className="font-mono text-[11px] text-neutral-500">
                    {new Date(s.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )
      ) : filteredOrders.length === 0 ? (
        <div className="border-3 border-dashed border-black bg-[#FAF8F5] p-12 text-center">
          <ShoppingBag className="mx-auto h-8 w-8 mb-2" />
          <p className="text-xs font-bold font-mono text-neutral-600">
            No tips or digital product orders recorded yet.
          </p>
        </div>
      ) : (
        <div className="border-3 border-black bg-white shadow-[5px_5px_0px_#000] divide-y-2 divide-black">
          {filteredOrders.map((o) => (
            <div key={o.id} className="flex items-center justify-between px-5 py-3.5 text-xs gap-4">
              <div className="min-w-0">
                <div className="font-mono font-bold text-black truncate">{o.buyer_email}</div>
                {o.note && (
                  <div className="text-neutral-600 italic truncate mt-0.5">&ldquo;{o.note}&rdquo;</div>
                )}
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="font-mono font-black text-sm">
                  ${(o.amount_cents / 100).toFixed(2)} {o.currency}
                </span>
                <span className="border border-black bg-[#FFE600] px-2 py-0.5 text-[10px] font-mono font-black uppercase">
                  {o.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
