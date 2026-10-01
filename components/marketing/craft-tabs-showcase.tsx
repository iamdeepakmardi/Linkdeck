"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Code2,
  FileText,
  FolderGit2,
  Headphones,
  Layers,
  Music2,
  Palette,
  Sparkles,
  Terminal,
  TrendingUp,
  Youtube,
  Zap,
} from "lucide-react";

export function CraftTabsShowcase() {
  const [activeTab, setActiveTab] = useState<"dev" | "design" | "music" | "founder">("dev");

  const tabs = [
    { id: "dev", label: "Developers", icon: Terminal, bg: "bg-[#C4B5FD]" },
    { id: "design", label: "Designers", icon: Palette, bg: "bg-[#FF6B8B]" },
    { id: "music", label: "Musicians", icon: Headphones, bg: "bg-[#A6FAE2]" },
    { id: "founder", label: "Founders", icon: Zap, bg: "bg-[#FFE600]" },
  ];

  return (
    <div className="w-full text-black">
      {/* Tab Switcher Pills */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-8 sm:mb-10">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 rounded-xl border-2 sm:border-3 border-black px-5 py-2.5 text-xs sm:text-sm font-black uppercase tracking-wider transition-all duration-140 cursor-pointer ${
                isActive
                  ? "bg-[#FFE600] text-black translate-x-[2px] translate-y-[2px] shadow-none"
                  : "bg-white text-black shadow-[3px_3px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_#000000]"
              }`}
            >
              <Icon className="h-4 w-4 stroke-[3]" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content Display in Neo-Brutalist Frame */}
      <div className="rounded-3xl border-3 sm:border-4 border-black bg-white p-6 sm:p-8 md:p-10 max-w-4xl mx-auto shadow-[8px_8px_0px_0px_#000000] relative overflow-hidden">
        {activeTab === "dev" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center animate-in fade-in duration-140">
            <div className="space-y-4 text-left">
              <span className="inline-flex items-center gap-1.5 rounded-lg border-2 border-black bg-[#C4B5FD] px-3 py-1 text-xs font-mono font-black uppercase text-black shadow-[2px_2px_0px_0px_#000000]">
                <Terminal className="h-3.5 w-3.5 stroke-[2.5]" />
                <span>For Software Engineers</span>
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-black tracking-tight leading-tight">
                Showcase your code, CLI tools, and architecture notes.
              </h3>
              <p className="text-sm font-medium text-black/80 leading-relaxed">
                Highlight GitHub repositories with live star counts, share terminal configs, and give recruiters a clean tech stack overview without third-party tracking cookies.
              </p>
              <div className="flex flex-wrap gap-2 pt-2 font-mono text-xs font-black">
                {["GITHUB REPOS", "STACK BADGES", "SUB-8MS EDGE", "TERMINAL THEME"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border-2 border-black bg-[#FAF8F5] px-2.5 py-1 text-black shadow-[1.5px_1.5px_0px_0px_#000000]"
                  >
                    ✓ {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Visual Card */}
            <div className="rounded-2xl border-3 border-black bg-[#FAF8F5] p-5 space-y-3 font-mono text-xs shadow-[4px_4px_0px_0px_#000000]">
              <div className="flex items-center justify-between border-b-2 border-black pb-2 text-[11px] font-bold text-black/70">
                <span>alexrivera.dev</span>
                <span className="text-black bg-[#A6FAE2] px-2 py-0.5 rounded border border-black font-black">
                  ● 14 REPOS LIVE
                </span>
              </div>
              <div className="rounded-xl border-2 border-black bg-white p-3.5 space-y-1 text-left shadow-[2px_2px_0px_0px_#000000]">
                <div className="flex items-center justify-between text-black font-black">
                  <span className="text-sm">hyperdrive-cache</span>
                  <span className="bg-[#FFE600] border border-black px-1.5 py-0.5 rounded text-[11px]">
                    ★ 2.4k
                  </span>
                </div>
                <div className="text-[11px] font-semibold text-black/70">
                  Sub-8ms edge connection pooling for PostgreSQL
                </div>
              </div>
              <div className="rounded-xl border-2 border-black bg-white p-3.5 space-y-1 text-left shadow-[2px_2px_0px_0px_#000000]">
                <div className="flex items-center justify-between text-black font-black">
                  <span className="text-sm">react-fluid-motion</span>
                  <span className="bg-[#FFE600] border border-black px-1.5 py-0.5 rounded text-[11px]">
                    ★ 890
                  </span>
                </div>
                <div className="text-[11px] font-semibold text-black/70">
                  Micro-interaction primitive library
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "design" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center animate-in fade-in duration-140">
            <div className="space-y-4 text-left">
              <span className="inline-flex items-center gap-1.5 rounded-lg border-2 border-black bg-[#FF6B8B] px-3 py-1 text-xs font-mono font-black uppercase text-black shadow-[2px_2px_0px_0px_#000000]">
                <Palette className="h-3.5 w-3.5 stroke-[2.5]" />
                <span>For Product &amp; Brand Designers</span>
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-black tracking-tight leading-tight">
                Your portfolio in high resolution, without platform compression.
              </h3>
              <p className="text-sm font-medium text-black/80 leading-relaxed">
                Embed Figma prototypes, display responsive image grids with retina clarity, and let clients book creative direction sprints right from your bio.
              </p>
              <div className="flex flex-wrap gap-2 pt-2 font-mono text-xs font-black">
                {["RETINA GALLERIES", "FIGMA EMBEDS", "CLIENT INQUIRIES", "CUSTOM TYPOGRAPHY"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border-2 border-black bg-[#FAF8F5] px-2.5 py-1 text-black shadow-[1.5px_1.5px_0px_0px_#000000]"
                  >
                    ✓ {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Visual Card */}
            <div className="rounded-2xl border-3 border-black bg-[#FAF8F5] p-5 space-y-3 text-left shadow-[4px_4px_0px_0px_#000000]">
              <div className="flex items-center justify-between border-b-2 border-black pb-2 text-[11px] font-black text-black/70">
                <span>design.linkdeck.app/elena</span>
                <span className="bg-[#FF6B8B] border border-black px-2 py-0.5 rounded text-black font-black uppercase">
                  EDITORIAL THEME
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="h-24 rounded-xl border-2 border-black bg-[#FFE600] flex items-center justify-center text-xs font-black uppercase text-black shadow-[2px_2px_0px_0px_#000000]">
                  <span>Fintech UI System</span>
                </div>
                <div className="h-24 rounded-xl border-2 border-black bg-[#7DD3FC] flex items-center justify-center text-xs font-black uppercase text-black shadow-[2px_2px_0px_0px_#000000]">
                  <span>3D Motion Reel</span>
                </div>
              </div>
              <div className="rounded-xl border-2 border-black bg-white p-3 flex items-center justify-between text-xs shadow-[2px_2px_0px_0px_#000000]">
                <span className="text-black font-black">Available for Q4 Brand Sprints</span>
                <span className="rounded-lg border-2 border-black bg-[#A6FAE2] text-black px-2.5 py-1 text-[11px] font-black uppercase shadow-[1px_1px_0px_0px_#000000]">
                  Inquire
                </span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "music" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center animate-in fade-in duration-140">
            <div className="space-y-4 text-left">
              <span className="inline-flex items-center gap-1.5 rounded-lg border-2 border-black bg-[#A6FAE2] px-3 py-1 text-xs font-mono font-black uppercase text-black shadow-[2px_2px_0px_0px_#000000]">
                <Music2 className="h-3.5 w-3.5 stroke-[2.5]" />
                <span>For Musicians &amp; Producers</span>
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-black tracking-tight leading-tight">
                Drop your newest release and sell tour merch directly.
              </h3>
              <p className="text-sm font-medium text-black/80 leading-relaxed">
                Stream previews from Spotify, SoundCloud, or native audio files. Sell beat licenses, gig tickets, and accept fan tips with 0% platform cuts.
              </p>
              <div className="flex flex-wrap gap-2 pt-2 font-mono text-xs font-black">
                {["AUDIO WAVEFORM", "SPOTIFY SYNC", "MERCH & STEMS", "FAN TIPS"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border-2 border-black bg-[#FAF8F5] px-2.5 py-1 text-black shadow-[1.5px_1.5px_0px_0px_#000000]"
                  >
                    ✓ {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Visual Card */}
            <div className="rounded-2xl border-3 border-black bg-[#FAF8F5] p-5 space-y-3 text-left shadow-[4px_4px_0px_0px_#000000]">
              <div className="flex items-center justify-between border-b-2 border-black pb-2 text-[11px] font-black text-black/70">
                <span>linkdeck.app/neonwaves</span>
                <span className="bg-[#A6FAE2] border border-black px-2 py-0.5 rounded text-black font-black uppercase">
                  ● NEW EP RELEASE
                </span>
              </div>
              <div className="rounded-xl border-2 border-black bg-white p-3.5 flex items-center justify-between shadow-[2px_2px_0px_0px_#000000]">
                <div>
                  <div className="text-sm font-black text-black uppercase">Midnight Mirage (EP)</div>
                  <div className="text-[11px] font-semibold text-black/60">Stream on Spotify &amp; Apple Music</div>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-black bg-[#FFE600] text-black font-black shadow-[1.5px_1.5px_0px_0px_#000000]">
                  ▶
                </span>
              </div>
              <div className="rounded-xl border-2 border-black bg-white p-3 flex items-center justify-between text-xs shadow-[2px_2px_0px_0px_#000000]">
                <span className="text-black font-bold">World Tour Tickets: London · Berlin · Tokyo</span>
                <span className="font-black text-black hover:underline">RSVP →</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "founder" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center animate-in fade-in duration-140">
            <div className="space-y-4 text-left">
              <span className="inline-flex items-center gap-1.5 rounded-lg border-2 border-black bg-[#FFE600] px-3 py-1 text-xs font-mono font-black uppercase text-black shadow-[2px_2px_0px_0px_#000000]">
                <Zap className="h-3.5 w-3.5 stroke-[2.5]" />
                <span>For Indie Founders &amp; Operators</span>
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-black tracking-tight leading-tight">
                Turn your bio into a high-converting launchpad.
              </h3>
              <p className="text-sm font-medium text-black/80 leading-relaxed">
                Collect waitlist signups, offer paid strategy advisory calls, and share your monthly MRR updates with clean charts and verification badges.
              </p>
              <div className="flex flex-wrap gap-2 pt-2 font-mono text-xs font-black">
                {["WAITLIST FORMS", "CAL.COM BOOKING", "MRR METRICS", "TURNSTILE VERIFIED"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border-2 border-black bg-[#FAF8F5] px-2.5 py-1 text-black shadow-[1.5px_1.5px_0px_0px_#000000]"
                  >
                    ✓ {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Visual Card */}
            <div className="rounded-2xl border-3 border-black bg-[#FAF8F5] p-5 space-y-3 text-left shadow-[4px_4px_0px_0px_#000000]">
              <div className="flex items-center justify-between border-b-2 border-black pb-2 text-[11px] font-black text-black/70">
                <span>linkdeck.app/samuel</span>
                <span className="bg-[#FFE600] border border-black px-2 py-0.5 rounded text-black font-black uppercase">
                  $34K MRR
                </span>
              </div>
              <div className="rounded-xl border-2 border-black bg-white p-3.5 space-y-1 shadow-[2px_2px_0px_0px_#000000]">
                <div className="text-sm font-black text-black uppercase">Join 4,200+ Operators on Substack</div>
                <div className="text-[11px] font-semibold text-black/60">Weekly breakdown of SaaS growth &amp; unit economics</div>
              </div>
              <div className="rounded-xl border-2 border-black bg-[#A6FAE2] p-3 flex items-center justify-between text-xs shadow-[2px_2px_0px_0px_#000000]">
                <span className="text-black font-black">Book 45-Min Strategy Session ($350)</span>
                <span className="rounded-md border border-black bg-white px-2 py-0.5 font-black uppercase text-[10px]">
                  Book →
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
