"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  Copy,
  ExternalLink,
  Flame,
  FolderGit2,
  Github,
  Globe,
  Headphones,
  Heart,
  Instagram,
  Layers,
  Link2,
  Mail,
  Music2,
  Pause,
  Play,
  Send,
  Share2,
  Sparkles,
  TrendingUp,
  Twitter,
  Youtube,
  Zap,
} from "lucide-react";

export function InteractiveHeroPhone() {
  const [mode, setMode] = useState<"bento" | "bio">("bento");
  const [isPlaying, setIsPlaying] = useState(true);
  const [tipped, setTipped] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeTheme, setActiveTheme] = useState<"yellow" | "mint" | "sky" | "pink">("yellow");

  const fireConfetti = (e: React.MouseEvent) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 50,
      spread: 70,
      origin: { x, y },
      colors: ["#FFE600", "#A6FAE2", "#7DD3FC", "#FF6B8B", "#C4B5FD", "#000000"],
    });
    setTipped(true);
    setTimeout(() => setTipped(false), 2500);
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText("https://linkdeck.app/alex");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Neo-brutalist theme palettes inside the phone
  const themes = {
    yellow: {
      name: "Canary Sun",
      bg: "bg-[#FFFDF8]",
      accent: "bg-[#FFE600]",
      card: "bg-white",
      cardAlt: "bg-[#FFE600]",
      tagBg: "bg-[#A6FAE2]",
    },
    mint: {
      name: "Cyber Mint",
      bg: "bg-[#F3FAF7]",
      accent: "bg-[#A6FAE2]",
      card: "bg-white",
      cardAlt: "bg-[#A6FAE2]",
      tagBg: "bg-[#FFE600]",
    },
    sky: {
      name: "Electric Sky",
      bg: "bg-[#F0F8FF]",
      accent: "bg-[#7DD3FC]",
      card: "bg-white",
      cardAlt: "bg-[#7DD3FC]",
      tagBg: "bg-[#FF6B8B]",
    },
    pink: {
      name: "Hot Coral",
      bg: "bg-[#FFF5F7]",
      accent: "bg-[#FF6B8B]",
      card: "bg-white",
      cardAlt: "bg-[#FF6B8B]",
      tagBg: "bg-[#FFE600]",
    },
  };

  const th = themes[activeTheme];

  return (
    <div className="relative w-full max-w-[580px] mx-auto py-4">
      {/* 1. Floating Top-Left Sticker: Realtime Visitors & Sparkline */}
      <div className="absolute -top-3 -left-6 z-20 hidden sm:flex items-center gap-2.5 rounded-xl border-2 border-black bg-[#A6FAE2] p-2.5 shadow-[4px_4px_0px_0px_#000000] -rotate-3 hover:rotate-0 transition-transform duration-140 select-none">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-black bg-white text-black font-black">
          <TrendingUp className="h-4 w-4 stroke-[3]" />
        </div>
        <div>
          <div className="flex items-center gap-1.5 text-xs font-black text-black">
            <span>+18.4%</span>
            <span className="text-[10px] font-mono text-black uppercase tracking-wider bg-white px-1 border border-black rounded">
              LIVE
            </span>
          </div>
          <div className="text-[10px] font-bold text-black/70">1,247 visits today</div>
        </div>
      </div>

      {/* 2. Floating Top-Right Sticker: Active Creators Stack */}
      <div className="absolute -top-4 -right-6 z-20 hidden sm:flex items-center gap-2 rounded-xl border-2 border-black bg-[#FF6B8B] p-2.5 shadow-[4px_4px_0px_0px_#000000] rotate-3 hover:rotate-0 transition-transform duration-140 select-none">
        <div className="flex -space-x-2">
          <div className="h-7 w-7 rounded-full border-2 border-black bg-[#FFE600] flex items-center justify-center text-[10px] font-black text-black">
            AR
          </div>
          <div className="h-7 w-7 rounded-full border-2 border-black bg-[#A6FAE2] flex items-center justify-center text-[10px] font-black text-black">
            JD
          </div>
          <div className="h-7 w-7 rounded-full border-2 border-black bg-[#7DD3FC] flex items-center justify-center text-[10px] font-black text-black">
            MK
          </div>
        </div>
        <div className="text-[11px] font-black text-black uppercase tracking-tight">
          <span>70k+</span> Creators
        </div>
      </div>

      {/* 3. Floating Bottom-Left Sticker: Interactive Tip Button */}
      <button
        type="button"
        onClick={fireConfetti}
        className="absolute -bottom-4 -left-6 z-20 hidden sm:flex items-center gap-2 rounded-xl border-2 border-black bg-[#FFE600] px-3.5 py-2 shadow-[4px_4px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none -rotate-2 hover:rotate-0 transition-all duration-140 cursor-pointer text-left select-none"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-lg border-2 border-black bg-white text-base">
          ☕
        </span>
        <div>
          <div className="text-[11px] font-black text-black uppercase tracking-tight">
            {tipped ? "Thank You! 🎉" : "Send $5 Tip"}
          </div>
          <div className="text-[9px] text-black/70 font-mono font-bold">click for confetti</div>
        </div>
      </button>

      {/* 4. Floating Bottom-Right Sticker: Sub-8ms Edge TTFB */}
      <div className="absolute -bottom-4 -right-6 z-20 hidden sm:flex items-center gap-2 rounded-xl border-2 border-black bg-[#7DD3FC] px-3.5 py-2 shadow-[4px_4px_0px_0px_#000000] rotate-2 hover:rotate-0 transition-transform duration-140 select-none">
        <span className="h-2 w-2 rounded-full bg-black animate-ping" />
        <div className="text-[10px] font-mono font-black text-black uppercase">
          &lt; 8ms Global Edge
        </div>
      </div>

      {/* 5. Center Mobile Frame with Neo-Brutalist Border & Hard Drop Shadow */}
      <div className="relative rounded-[40px] border-3 sm:border-4 border-black bg-white p-3.5 sm:p-4 shadow-[10px_10px_0px_0px_#000000] transition-all">
        {/* Phone Notch & Speaker */}
        <div className="mx-auto mb-3 flex h-4 w-28 items-center justify-center rounded-full border-2 border-black bg-black">
          <div className="h-1.5 w-1.5 rounded-full bg-[#A6FAE2] mr-2" />
          <div className="h-1.5 w-10 rounded-full bg-neutral-800" />
        </div>

        {/* Outer Phone Shell */}
        <div className={`relative overflow-hidden rounded-[28px] border-2 border-black ${th.bg} transition-colors duration-140`}>
          {/* Top Address Bar inside Phone */}
          <div className="flex items-center justify-between border-b-2 border-black bg-white px-3 sm:px-4 py-2">
            {/* Slug link with Copy click */}
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 rounded-lg border-2 border-black bg-[#FAF8F5] px-2.5 py-1 text-[11px] font-mono font-bold text-black shadow-[1.5px_1.5px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140"
              title="Click to copy live URL"
            >
              <span className="h-2 w-2 rounded-full bg-[#10B981] border border-black" />
              <span>linkdeck.app/alex</span>
              {copied ? <Check className="h-3 w-3 stroke-[3]" /> : <Copy className="h-3 w-3 opacity-60" />}
            </button>

            {/* Mode Switcher: Bento vs Bio */}
            <div className="flex items-center rounded-lg border-2 border-black bg-white p-0.5 text-[10px] font-black">
              <button
                type="button"
                onClick={() => setMode("bento")}
                className={`rounded-md px-2 py-0.5 transition-all duration-140 ${
                  mode === "bento"
                    ? "bg-[#FFE600] text-black border border-black shadow-[1px_1px_0px_0px_#000000]"
                    : "text-black/60 hover:text-black"
                }`}
              >
                Bento
              </button>
              <button
                type="button"
                onClick={() => setMode("bio")}
                className={`rounded-md px-2 py-0.5 transition-all duration-140 ${
                  mode === "bio"
                    ? "bg-[#FFE600] text-black border border-black shadow-[1px_1px_0px_0px_#000000]"
                    : "text-black/60 hover:text-black"
                }`}
              >
                Bio
              </button>
            </div>
          </div>

          {/* Theme Quick Switcher Strip inside Phone */}
          <div className="flex items-center justify-between border-b-2 border-black bg-[#FAF8F5] px-3 py-1.5 text-[10px] font-mono font-black">
            <span className="text-black/70 uppercase">Palette:</span>
            <div className="flex items-center gap-1.5">
              {[
                { id: "yellow", label: "Canary", color: "bg-[#FFE600]" },
                { id: "mint", label: "Mint", color: "bg-[#A6FAE2]" },
                { id: "sky", label: "Sky", color: "bg-[#7DD3FC]" },
                { id: "pink", label: "Coral", color: "bg-[#FF6B8B]" },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTheme(item.id as any)}
                  className={`flex items-center gap-1 rounded border-2 border-black px-1.5 py-0.5 transition-all duration-140 ${
                    activeTheme === item.id
                      ? `${item.color} shadow-[1.5px_1.5px_0px_0px_#000000] -translate-y-0.5`
                      : "bg-white text-black/70 hover:bg-neutral-100"
                  }`}
                >
                  <span className={`h-2 w-2 rounded-full border border-black ${item.color}`} />
                  <span className="text-[9px] uppercase">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Inside Viewport Screen */}
          <div className="p-4 sm:p-5 space-y-4 max-h-[460px] overflow-y-auto select-none">
            {/* Creator Profile Header */}
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-2.5 flex h-16 w-16 items-center justify-center rounded-2xl border-3 border-black bg-[#FFE600] text-xl font-black text-black shadow-[3px_3px_0px_0px_#000000]">
                AR
                <span className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full border-2 border-black bg-[#10B981] flex items-center justify-center text-[10px] text-white">
                  ✓
                </span>
              </div>
              <h3 className="text-lg font-black tracking-tight text-black flex items-center gap-1.5">
                <span>Alex Rivera</span>
                <span className="rounded-md border border-black bg-[#7DD3FC] px-1 text-[9px] font-black uppercase">
                  PRO
                </span>
              </h3>
              <p className="mt-0.5 text-xs font-semibold text-black/70 max-w-[30ch] leading-relaxed">
                Staff Systems Engineer &amp; Designer · 100k+ building at the edge
              </p>

              {/* Social Channels Row */}
              <div className="mt-3 flex items-center gap-2 text-black">
                {[
                  { icon: Youtube, bg: "hover:bg-[#FF6B8B]" },
                  { icon: Twitter, bg: "hover:bg-[#7DD3FC]" },
                  { icon: Github, bg: "hover:bg-[#C4B5FD]" },
                  { icon: Instagram, bg: "hover:bg-[#FFE600]" },
                ].map((s, idx) => {
                  const Icon = s.icon;
                  return (
                    <span
                      key={idx}
                      className={`p-1.5 rounded-lg border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140 cursor-pointer ${s.bg}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Mode 1: Bento Mode */}
            {mode === "bento" && (
              <div className="space-y-3 pt-1 animate-in fade-in duration-140">
                {/* Bento Card 1: Interactive Audio Widget */}
                <div
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-3.5 rounded-2xl border-2 border-black bg-white shadow-[3px_3px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_#000000] transition-all duration-140 cursor-pointer flex items-center justify-between"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-black bg-[#FFE600] text-black shadow-[2px_2px_0px_0px_#000000]">
                      {isPlaying ? (
                        <Pause className="h-4 w-4 stroke-[3]" />
                      ) : (
                        <Play className="h-4 w-4 fill-black stroke-[2] ml-0.5" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-black text-black truncate uppercase">Dayvan Cowboy</div>
                      <div className="text-[10px] font-bold text-black/60 truncate">Boards of Canada · Spotify</div>
                    </div>
                  </div>

                  {/* Animated Waveform Equalizer */}
                  <div className="flex items-end gap-1 h-5 px-1">
                    {[0.6, 1, 0.4, 0.9, 0.5, 0.85, 0.3].map((height, i) => (
                      <span
                        key={i}
                        className="w-1 rounded-sm bg-black border border-black transition-all duration-140"
                        style={{
                          height: isPlaying ? `${height * 18}px` : "4px",
                          backgroundColor: i % 2 === 0 ? "#FFE600" : "#FF6B8B",
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Bento Card 2: 2-Column Showcase */}
                <div className="grid grid-cols-2 gap-2.5">
                  {/* Micro Card 1: Featured Project */}
                  <div className="p-3 rounded-2xl border-2 border-black bg-[#C4B5FD] shadow-[3px_3px_0px_0px_#000000] flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono font-black uppercase text-black bg-white px-1.5 py-0.5 rounded border border-black">
                        FEATURED
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 stroke-[3] text-black" />
                    </div>
                    <div className="mt-3 text-left">
                      <div className="text-xs font-black text-black leading-tight">Hyperdrive Cache</div>
                      <div className="text-[9px] font-mono font-bold text-black/70 mt-1">sub-8ms edge</div>
                    </div>
                  </div>

                  {/* Micro Card 2: Advisory Consulting */}
                  <div className="p-3 rounded-2xl border-2 border-black bg-[#A6FAE2] shadow-[3px_3px_0px_0px_#000000] flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono font-black uppercase text-black bg-white px-1.5 py-0.5 rounded border border-black">
                        CONSULTING
                      </span>
                      <span className="text-[10px] font-black text-black bg-[#FFE600] px-1 border border-black rounded">
                        $2,500
                      </span>
                    </div>
                    <div className="mt-3 text-left">
                      <div className="text-xs font-black text-black leading-tight">System Audit</div>
                      <div className="text-[9px] font-bold text-black/70 mt-1">Next.js &amp; Workers</div>
                    </div>
                  </div>
                </div>

                {/* Bento Card 3: Interactive Confetti Tip */}
                <div className="p-3 rounded-2xl border-2 border-black bg-[#FFE600] shadow-[3px_3px_0px_0px_#000000] flex items-center justify-between">
                  <div className="text-left">
                    <div className="text-xs font-black text-black uppercase">Support Alex&apos;s Work</div>
                    <div className="text-[10px] font-bold text-black/70">Free open source software</div>
                  </div>
                  <button
                    type="button"
                    onClick={fireConfetti}
                    className="inline-flex items-center gap-1 rounded-xl border-2 border-black bg-white px-3 py-1.5 text-xs font-black text-black shadow-[2px_2px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all duration-140 cursor-pointer"
                  >
                    <Heart className="h-3.5 w-3.5 fill-[#FF6B8B] text-black" />
                    <span>$5 Tip</span>
                  </button>
                </div>
              </div>
            )}

            {/* Mode 2: Classic Bio List Mode */}
            {mode === "bio" && (
              <div className="space-y-2.5 pt-1 animate-in fade-in duration-140">
                <div className="group flex items-center justify-between p-3.5 rounded-xl border-2 border-black bg-white shadow-[3px_3px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-140 cursor-pointer">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-black bg-[#C4B5FD] text-black font-black">
                      <FolderGit2 className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 text-left">
                      <div className="text-xs font-black text-black truncate uppercase">Open Source Utilities</div>
                      <div className="text-[10px] font-bold text-black/60 truncate">12k GitHub stars</div>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 stroke-[3] text-black group-hover:translate-x-0.5 transition-transform" />
                </div>

                <div className="group flex items-center justify-between p-3.5 rounded-xl border-2 border-black bg-white shadow-[3px_3px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-140 cursor-pointer">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-black bg-[#FF6B8B] text-black font-black">
                      <Youtube className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 text-left">
                      <div className="text-xs font-black text-black truncate uppercase">Next.js 15 Deep Dive</div>
                      <div className="text-[10px] font-bold text-black/60 truncate">New 45-min masterclass</div>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 stroke-[3] text-black group-hover:translate-x-0.5 transition-transform" />
                </div>

                <div className="group flex items-center justify-between p-3.5 rounded-xl border-2 border-black bg-white shadow-[3px_3px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-140 cursor-pointer">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-black bg-[#FFE600] text-black font-black">
                      <Link2 className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 text-left">
                      <div className="text-xs font-black text-black truncate uppercase">Book 1:1 Architecture Audit</div>
                      <div className="text-[10px] font-bold text-black/60 truncate">2 slots available for this month</div>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 stroke-[3] text-black group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            )}

            {/* Bottom Brand Strip inside Phone */}
            <div className="pt-2 text-center border-t-2 border-black/10">
              <span className="text-[10px] font-mono font-black uppercase text-black/50">
                Created with Linkdeck · Cloudflare Workers Edge
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Helpful Hint under Frame */}
      <div className="mt-4 flex items-center justify-center gap-2 text-xs font-bold text-black/70">
        <Sparkles className="h-3.5 w-3.5 text-black" />
        <span>
          Click <strong className="text-black uppercase">Bento / Bio</strong> or change palette to test live.
        </span>
      </div>
    </div>
  );
}
