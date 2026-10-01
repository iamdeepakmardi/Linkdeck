"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  DollarSign,
  Flame,
  Globe2,
  Headphones,
  Heart,
  Layers,
  Link2,
  Music2,
  Palette,
  Pause,
  Play,
  Radio,
  Share2,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Volume2,
  Zap,
} from "lucide-react";

export function InteractiveBentoGrid() {
  // Card 1 State: Audio Player
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSeconds, setPlaybackSeconds] = useState(42);

  // Card 2 State: Theme Morph
  const [themeMode, setThemeMode] = useState<"yellow" | "mint" | "sky" | "pink">("yellow");

  // Card 3 State: Tip Jar
  const [selectedTip, setSelectedTip] = useState<number | null>(null);

  const handleTip = (amount: number, e: React.MouseEvent) => {
    setSelectedTip(amount);
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 60,
      spread: 75,
      origin: { x, y },
      colors: ["#FFE600", "#A6FAE2", "#7DD3FC", "#FF6B8B", "#000000"],
    });

    setTimeout(() => setSelectedTip(null), 3000);
  };

  const themeConfigs = {
    yellow: {
      name: "Canary Sun",
      bg: "bg-[#FFE600]",
      pill: "bg-white text-black",
      preview: "bg-[#FFFDF8]",
    },
    mint: {
      name: "Cyber Mint",
      bg: "bg-[#A6FAE2]",
      pill: "bg-white text-black",
      preview: "bg-[#F3FAF7]",
    },
    sky: {
      name: "Electric Sky",
      bg: "bg-[#7DD3FC]",
      pill: "bg-white text-black",
      preview: "bg-[#F0F8FF]",
    },
    pink: {
      name: "Hot Coral",
      bg: "bg-[#FF6B8B]",
      pill: "bg-white text-black",
      preview: "bg-[#FFF5F7]",
    },
  };

  const currentTheme = themeConfigs[themeMode];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5 w-full text-black">
      {/* Bento Item 1: Interactive Audio Widget (Span 2 cols on tablet+) */}
      <div className="md:col-span-2 rounded-2xl border-3 border-black bg-white p-6 sm:p-7 shadow-[6px_6px_0px_0px_#000000] flex flex-col justify-between relative overflow-hidden text-left group">
        <div>
          <div className="flex items-center justify-between mb-4">
            <span className="inline-flex items-center gap-2 rounded-lg border-2 border-black bg-[#FFE600] px-3 py-1 text-xs font-black uppercase tracking-wider text-black shadow-[2px_2px_0px_0px_#000000]">
              <Music2 className="h-3.5 w-3.5 stroke-[2.5]" />
              <span>Media &amp; Sound Widget</span>
            </span>
            <span className="rounded-md border-2 border-black bg-[#A6FAE2] px-2 py-0.5 text-[10px] font-mono font-black uppercase text-black shadow-[1.5px_1.5px_0px_0px_#000000]">
              Live Stream
            </span>
          </div>

          <h3 className="text-2xl font-black text-black tracking-tight leading-tight">
            Embed tracks, podcasts, and video with zero iframe bloat.
          </h3>
          <p className="text-sm font-medium text-black/75 mt-2 leading-relaxed max-w-[46ch]">
            Let fans listen to your Spotify track, watch your YouTube premiere, or hear voice notes directly inside your page without slow embeds.
          </p>
        </div>

        {/* Interactive Player Box */}
        <div className="mt-6 rounded-xl border-2 border-black bg-[#FAF8F5] p-4 shadow-[4px_4px_0px_0px_#000000]">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              {/* Play/Pause Trigger */}
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-black bg-[#FFE600] text-black shadow-[2px_2px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all duration-140 cursor-pointer"
                title={isPlaying ? "Pause track" : "Play track"}
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5 stroke-[3]" />
                ) : (
                  <Play className="h-5 w-5 fill-black stroke-[2] ml-0.5" />
                )}
              </button>

              <div className="min-w-0">
                <div className="text-sm font-black text-black truncate uppercase">
                  Dayvan Cowboy (Original Mix)
                </div>
                <div className="text-xs font-bold text-black/60 truncate">
                  Boards of Canada · 1.4M streams
                </div>
              </div>
            </div>

            {/* Equalizer Frequency Bars */}
            <div className="flex items-end gap-1 h-7 shrink-0">
              {[0.4, 0.9, 0.3, 0.8, 1, 0.6, 0.85, 0.4].map((bar, i) => (
                <span
                  key={i}
                  className="w-1.5 rounded-sm border border-black transition-all duration-140"
                  style={{
                    height: isPlaying ? `${bar * 28}px` : "5px",
                    backgroundColor: i % 2 === 0 ? "#FFE600" : "#A6FAE2",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Time Scrubber */}
          <div className="mt-3 flex items-center gap-2.5 text-[11px] font-mono font-black text-black/70">
            <span>0:{playbackSeconds}</span>
            <div className="relative flex-1 h-2 rounded-full border-2 border-black bg-white overflow-hidden">
              <div
                className="h-full bg-[#FFE600] transition-all duration-140"
                style={{ width: `${(playbackSeconds / 180) * 100}%` }}
              />
            </div>
            <span>3:00</span>
          </div>
        </div>
      </div>

      {/* Bento Item 2: Live Theme Morph Card */}
      <div className={`rounded-2xl border-3 border-black ${currentTheme.bg} p-6 sm:p-7 shadow-[6px_6px_0px_0px_#000000] flex flex-col justify-between transition-colors duration-140 relative overflow-hidden text-left group`}>
        <div>
          <div className="flex items-center justify-between mb-4">
            <span className={`inline-flex items-center gap-2 rounded-lg border-2 border-black ${currentTheme.pill} px-2.5 py-1 text-xs font-black uppercase shadow-[2px_2px_0px_0px_#000000]`}>
              <Palette className="h-3.5 w-3.5 stroke-[2.5]" />
              <span>Theme Morph</span>
            </span>
            <span className="text-[10px] font-mono font-black uppercase text-black">Click below</span>
          </div>

          <h3 className="text-xl font-black text-black tracking-tight leading-tight">
            Instant Theme Engine
          </h3>
          <p className="text-xs font-bold text-black/80 mt-2 leading-relaxed">
            Switch palettes and typography in 1 click with real-time CSS variables.
          </p>
        </div>

        {/* Theme Selectors */}
        <div className="mt-6 pt-4 border-t-2 border-black space-y-2.5">
          <div className="flex items-center justify-between text-xs font-mono font-black text-black">
            <span>ACTIVE: {currentTheme.name}</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[
              { id: "yellow", color: "bg-[#FFE600]" },
              { id: "mint", color: "bg-[#A6FAE2]" },
              { id: "sky", color: "bg-[#7DD3FC]" },
              { id: "pink", color: "bg-[#FF6B8B]" },
            ].map((th) => (
              <button
                key={th.id}
                type="button"
                onClick={() => setThemeMode(th.id as any)}
                className={`flex h-10 w-full items-center justify-center rounded-xl border-2 border-black ${th.color} shadow-[2px_2px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all duration-140 cursor-pointer ${
                  themeMode === th.id ? "ring-2 ring-black -translate-y-0.5" : ""
                }`}
                title={`Select ${th.id} theme`}
              >
                {themeMode === th.id && <Check className="h-4 w-4 stroke-[3] text-black" />}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bento Item 3: Creator Monetization / Tip Jar */}
      <div className="rounded-2xl border-3 border-black bg-[#A6FAE2] p-6 sm:p-7 shadow-[6px_6px_0px_0px_#000000] flex flex-col justify-between relative overflow-hidden text-left group">
        <div>
          <div className="flex items-center justify-between mb-4">
            <span className="inline-flex items-center gap-2 rounded-lg border-2 border-black bg-white px-2.5 py-1 text-xs font-black uppercase text-black shadow-[2px_2px_0px_0px_#000000]">
              <DollarSign className="h-3.5 w-3.5 stroke-[3]" />
              <span>Direct Tips</span>
            </span>
          </div>

          <h3 className="text-xl font-black text-black tracking-tight leading-tight">
            Fan Tips &amp; Services
          </h3>
          <p className="text-xs font-bold text-black/80 mt-2 leading-relaxed">
            Sell consulting, courses, or collect tips with 0% platform cuts.
          </p>
        </div>

        {/* Interactive Tip Buttons */}
        <div className="mt-6 pt-4 border-t-2 border-black">
          <div className="text-[11px] font-mono font-black text-black mb-2.5">
            {selectedTip ? `🎉 Sent $${selectedTip}! Confetti fired!` : "TEST DIRECT TIP:"}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[5, 10, 25].map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={(e) => handleTip(amt, e)}
                className="flex items-center justify-center rounded-xl border-2 border-black bg-white py-2.5 text-xs font-black text-black shadow-[2.5px_2.5px_0px_0px_#000000] hover:bg-[#FFE600] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all duration-140 cursor-pointer"
              >
                <span>+${amt}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bento Item 4: Edge Latency Radar (Span 2 cols on desktop) */}
      <div className="md:col-span-2 lg:col-span-2 rounded-2xl border-3 border-black bg-[#7DD3FC] p-6 sm:p-7 shadow-[6px_6px_0px_0px_#000000] flex flex-col justify-between relative overflow-hidden text-left group">
        <div>
          <div className="flex items-center justify-between mb-4">
            <span className="inline-flex items-center gap-2 rounded-lg border-2 border-black bg-white px-3 py-1 text-xs font-black uppercase text-black shadow-[2px_2px_0px_0px_#000000]">
              <Zap className="h-3.5 w-3.5 stroke-[3] text-black" />
              <span>Cloudflare Workers V8 Mesh</span>
            </span>
            <span className="flex items-center gap-1.5 text-xs font-mono font-black text-black bg-[#FFE600] px-2 py-0.5 rounded-md border-2 border-black shadow-[1.5px_1.5px_0px_0px_#000000]">
              <span className="h-2 w-2 rounded-full bg-black animate-pulse" />
              <span>300+ Cities</span>
            </span>
          </div>

          <h3 className="text-2xl font-black text-black tracking-tight leading-tight">
            Sub-8ms response time anywhere on earth.
          </h3>
          <p className="text-sm font-medium text-black/80 mt-2 leading-relaxed max-w-[48ch]">
            Compiled to lightweight V8 edge isolates. Zero origin cold starts, instant cache invalidation upon saving.
          </p>
        </div>

        {/* Global Cities Latency Grid */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-4 border-t-2 border-black">
          {[
            { city: "Tokyo", ttfb: "6ms", flag: "🇯🇵" },
            { city: "London", ttfb: "8ms", flag: "🇬🇧" },
            { city: "San Francisco", ttfb: "5ms", flag: "🇺🇸" },
            { city: "Frankfurt", ttfb: "7ms", flag: "🇩🇪" },
          ].map((loc) => (
            <div
              key={loc.city}
              className="rounded-xl border-2 border-black bg-white p-3 text-left shadow-[2px_2px_0px_0px_#000000]"
            >
              <div className="text-xs font-black text-black">
                <span>{loc.flag} {loc.city}</span>
              </div>
              <div className="mt-1 text-base font-mono font-black text-black">
                {loc.ttfb}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bento Item 5: Privacy by Design */}
      <div className="md:col-span-2 lg:col-span-2 rounded-2xl border-3 border-black bg-[#C4B5FD] p-6 sm:p-7 shadow-[6px_6px_0px_0px_#000000] flex flex-col justify-between relative overflow-hidden text-left group">
        <div>
          <div className="flex items-center justify-between mb-4">
            <span className="inline-flex items-center gap-2 rounded-lg border-2 border-black bg-white px-3 py-1 text-xs font-black uppercase text-black shadow-[2px_2px_0px_0px_#000000]">
              <ShieldCheck className="h-3.5 w-3.5 stroke-[3]" />
              <span>Zero-Tracker Architecture</span>
            </span>
            <span className="rounded-md border-2 border-black bg-[#A6FAE2] px-2 py-0.5 text-xs font-mono font-black uppercase text-black shadow-[1.5px_1.5px_0px_0px_#000000]">
              GDPR Native
            </span>
          </div>

          <h3 className="text-2xl font-black text-black tracking-tight leading-tight">
            Zero tracking cookies. Zero ads. Absolute visitor trust.
          </h3>
          <p className="text-sm font-medium text-black/80 mt-2 leading-relaxed max-w-[48ch]">
            Legacy link tools sell follower telemetry to third-party ad brokers. Linkdeck aggregates visitors with rotating daily cryptographic hashes that never store identifiable info.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-4 border-t-2 border-black text-xs font-mono font-black">
          <span className="flex items-center gap-1.5 rounded-lg border-2 border-black bg-white px-3 py-1.5 shadow-[2px_2px_0px_0px_#000000]">
            <CheckCircle2 className="h-4 w-4 stroke-[3]" />
            <span>NO COOKIES</span>
          </span>
          <span className="flex items-center gap-1.5 rounded-lg border-2 border-black bg-white px-3 py-1.5 shadow-[2px_2px_0px_0px_#000000]">
            <CheckCircle2 className="h-4 w-4 stroke-[3]" />
            <span>DNT &amp; GPC HONORED</span>
          </span>
          <span className="flex items-center gap-1.5 rounded-lg border-2 border-black bg-white px-3 py-1.5 shadow-[2px_2px_0px_0px_#000000]">
            <CheckCircle2 className="h-4 w-4 stroke-[3]" />
            <span>TURNSTILE PROTECTED</span>
          </span>
        </div>
      </div>
    </div>
  );
}
