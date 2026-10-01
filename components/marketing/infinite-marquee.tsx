"use client";

import React from "react";
import {
  Code,
  FileCode2,
  FolderGit2,
  Headphones,
  Layers,
  Music2,
  Sparkles,
  Tv,
  Twitter,
  Youtube,
  Zap,
  ShieldCheck,
  Globe2,
} from "lucide-react";

export function InfiniteMarquee() {
  const platforms = [
    { label: "YouTube Creators", icon: Youtube, bg: "bg-[#FF6B8B]" },
    { label: "Spotify & Sound", icon: Music2, bg: "bg-[#A6FAE2]" },
    { label: "GitHub Engineers", icon: FolderGit2, bg: "bg-[#C4B5FD]" },
    { label: "Figma Designers", icon: Layers, bg: "bg-[#7DD3FC]" },
    { label: "Substack Writers", icon: FileCode2, bg: "bg-[#FFE600]" },
    { label: "Twitch Streamers", icon: Tv, bg: "bg-[#C4B5FD]" },
    { label: "Podcasters & Audio", icon: Headphones, bg: "bg-[#A6FAE2]" },
    { label: "X & Bluesky", icon: Twitter, bg: "bg-[#7DD3FC]" },
    { label: "Indie Founders", icon: Sparkles, bg: "bg-[#FFE600]" },
  ];

  const highlights = [
    { text: "SUB-8MS LATENCY", tag: "⚡ EDGE" },
    { text: "0 TRACKING COOKIES", tag: "🛡️ PRIVACY" },
    { text: "15 MODULAR WIDGETS", tag: "🧩 BENTO" },
    { text: "8 CURATED THEMES", tag: "🎨 BESPOKE" },
    { text: "CLOUDFLARE WORKERS", tag: "🌍 V8 GLOBAL" },
    { text: "CUSTOM DOMAIN FREE", tag: "🔗 SSL READY" },
    { text: "ZERO ADS GUARANTEE", tag: "✨ PURE" },
  ];

  return (
    <div className="w-full border-y-3 border-black bg-[#FFE600] py-4 select-none overflow-hidden space-y-3">
      {/* Track 1: Creator Community Cards */}
      <div className="flex w-max animate-marquee gap-3 sm:gap-4">
        {[...platforms, ...platforms, ...platforms].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="flex items-center gap-2.5 rounded-xl border-2 border-black bg-white px-4 py-2 text-xs sm:text-sm font-black text-black shadow-[3px_3px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_#000000] transition-all duration-140 shrink-0"
            >
              <span className={`flex h-6 w-6 items-center justify-center rounded-md border-2 border-black ${item.bg}`}>
                <Icon className="h-3.5 w-3.5 text-black" />
              </span>
              <span className="whitespace-nowrap uppercase tracking-tight">{item.label}</span>
            </div>
          );
        })}
      </div>

      {/* Track 2: Core Engineering & Feature Badges (Reverse Marquee) */}
      <div className="flex w-max animate-marquee-reverse gap-3 sm:gap-4">
        {[...highlights, ...highlights, ...highlights].map((item, idx) => {
          return (
            <div
              key={idx}
              className="flex items-center gap-2 rounded-lg border-2 border-black bg-black text-white px-3.5 py-1 text-xs font-mono font-black shadow-[2px_2px_0px_0px_#FFFFFF] shrink-0"
            >
              <span className="text-[#FFE600]">{item.tag}</span>
              <span className="text-white/40">/</span>
              <span className="tracking-wider">{item.text}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
