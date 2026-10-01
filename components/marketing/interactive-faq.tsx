"use client";

import React, { useState } from "react";
import { ChevronDown, Plus, Sparkles } from "lucide-react";

export function InteractiveFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How is Linkdeck different from Linktree or Beacons?",
      a: "Traditional link aggregators give you a rigid, single-column list of buttons plastered with ads and third-party tracking cookies. Linkdeck compiles your profile into a modular bento website executed on Cloudflare Workers edge nodes (<8ms global latency) with zero tracking cookies and 15 rich widgets (Audio, Projects, Galleries, and Forms).",
    },
    {
      q: "Can I expand my link-in-bio into a full website later without changing my URL?",
      a: "Yes! That is the core architecture of Linkdeck. You can start with simple link buttons today. When your audience grows, you can add project portfolios, client booking forms, and media galleries in 1 click without ever rebuilding your site on Framer or breaking your links.",
    },
    {
      q: "Are there really zero tracking cookies on my visitors?",
      a: "Yes. Linkdeck uses rotating daily cryptographic hashes (SHA-256) to count unique visitors and clicks. We never store personal identifiers, IP addresses, or cross-site tracking cookies. Your page fully honors Do Not Track (DNT) and Global Privacy Control (Sec-GPC).",
    },
    {
      q: "Can I use custom domains or custom themes?",
      a: "Absolutely. You get 8 handcrafted design systems out of the box with instant CSS token switching, and you can map your own custom domain (e.g., yourname.com) directly through Cloudflare Workers with automatic SSL certificates.",
    },
    {
      q: "How fast is page load time for international visitors?",
      a: "Sub-8ms Time to First Byte (TTFB). Your Linkdeck page is compiled to lightweight V8 isolates cached in 300+ cities globally, loading instantly anywhere from Tokyo to New York.",
    },
  ];

  return (
    <div className="w-full max-w-3xl mx-auto space-y-4 text-black">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={`rounded-2xl border-3 border-black transition-all duration-140 overflow-hidden ${
              isOpen
                ? "bg-white shadow-[6px_6px_0px_0px_#000000] -translate-x-[2px] -translate-y-[2px]"
                : "bg-white shadow-[4px_4px_0px_0px_#000000] hover:shadow-[5px_5px_0px_0px_#000000] hover:-translate-x-[1px] hover:-translate-y-[1px]"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className={`flex w-full items-center justify-between p-5 text-left text-sm sm:text-base font-black text-black transition-colors duration-140 cursor-pointer ${
                isOpen ? "bg-[#FFE600] border-b-2 border-black" : "hover:bg-[#FAF8F5]"
              }`}
            >
              <span className="pr-4">{faq.q}</span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 border-black bg-white transition-transform duration-140 ml-2 shadow-[2px_2px_0px_0px_#000000] ${
                  isOpen ? "rotate-45 bg-black text-white" : "text-black"
                }`}
              >
                <Plus className="h-4 w-4 stroke-[3]" />
              </span>
            </button>

            {isOpen && (
              <div className="p-5 sm:p-6 text-xs sm:text-sm text-black/85 font-medium leading-relaxed bg-[#FAF8F5] animate-in fade-in duration-140">
                {faq.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
