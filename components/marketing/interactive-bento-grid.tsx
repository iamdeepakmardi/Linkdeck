"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Code2,
  Copy,
  ExternalLink,
  Eye,
  FileCode2,
  Layers,
  Sparkles,
  Terminal,
  Volume2,
  Zap,
} from "lucide-react";
import { WIDGET_DESIGN_SYSTEMS, type WidgetDesignSystem } from "./widget-design-systems-data";

export function InteractiveBentoGrid() {
  const [activeCategory, setActiveCategory] = useState<
    "all" | "physical" | "tactile" | "retro" | "atmospheric" | "refined"
  >("all");
  const [selectedSystemId, setSelectedSystemId] = useState<string>("neo-brutalist");
  const [inspectedSystemId, setInspectedSystemId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [pressedNeu, setPressedNeu] = useState<boolean>(false);
  const [claySquish, setClaySquish] = useState<boolean>(false);
  const [clickCounts, setClickCounts] = useState<Record<string, number>>({});

  const filteredSystems = WIDGET_DESIGN_SYSTEMS.filter((sys) => {
    if (activeCategory === "all") return true;
    return sys.category === activeCategory;
  });

  const selectedSystem =
    WIDGET_DESIGN_SYSTEMS.find((s) => s.id === selectedSystemId) ||
    WIDGET_DESIGN_SYSTEMS[0];

  const handleLinkClick = (system: WidgetDesignSystem, e: React.MouseEvent) => {
    e.preventDefault();
    setClickCounts((prev) => ({
      ...prev,
      [system.id]: (prev[system.id] || 0) + 1,
    }));

    if (system.id === "claymorphism") {
      setClaySquish(true);
      setTimeout(() => setClaySquish(false), 300);
    }
    if (system.id === "neumorphism") {
      setPressedNeu(true);
      setTimeout(() => setPressedNeu(false), 500);
    }

    // Fire confetti for playful systems
    if (["neo-brutalist", "claymorphism", "kinetic"].includes(system.id)) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (rect.left + rect.width / 2) / window.innerWidth;
      const y = (rect.top + rect.height / 2) / window.innerHeight;

      confetti({
        particleCount: 45,
        spread: 60,
        origin: { x, y },
        colors: [system.tokens.accent, "#000000", "#FFE600", "#A6FAE2", "#7DD3FC"],
      });
    }
  };

  const handleCopyTokens = (system: WidgetDesignSystem) => {
    const tokenText = JSON.stringify(system.tokens, null, 2);
    navigator.clipboard?.writeText(tokenText);
    setCopiedId(system.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="w-full space-y-10 text-black">
      {/* 1. Category Filter & Control Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl border-3 border-black bg-white shadow-[4px_4px_0px_0px_#000000]">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 justify-center sm:justify-start">
          {[
            { id: "all", label: "All 10 Systems (Complete)" },
            { id: "physical", label: "Physical & Hard" },
            { id: "tactile", label: "Tactile & 3D" },
            { id: "retro", label: "Retro & Hacker" },
            { id: "atmospheric", label: "Atmospheric & Neon" },
            { id: "refined", label: "Refined & Motion" },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-3.5 py-1.5 rounded-lg border-2 border-black text-xs font-black uppercase tracking-wider transition-all duration-140 cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-[#FFE600] text-black shadow-none translate-x-[1px] translate-y-[1px]"
                  : "bg-[#FAF8F5] text-black shadow-[2px_2px_0px_0px_#000000] hover:bg-white hover:-translate-x-[1px] hover:-translate-y-[1px]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Live Badge */}
        <div className="inline-flex items-center gap-2 rounded-lg border-2 border-black bg-[#A6FAE2] px-3 py-1 text-xs font-mono font-black uppercase text-black shadow-[2px_2px_0px_0px_#000000] shrink-0">
          <span className="h-2 w-2 rounded-full bg-black animate-pulse" />
          <span>10 / 20 SYSTEMS ACTIVE</span>
        </div>
      </div>

      {/* 2. Responsive Grid of the 10 Authentic Design Systems */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
        {filteredSystems.map((system) => {
          const clicks = clickCounts[system.id] || 0;
          const isInspecting = inspectedSystemId === system.id;

          return (
            <div
              key={system.id}
              className="flex flex-col justify-between rounded-3xl border-3 border-black bg-white p-5 sm:p-6 shadow-[6px_6px_0px_0px_#000000] relative overflow-hidden group transition-all duration-140 hover:shadow-[8px_8px_0px_0px_#000000]"
            >
              {/* Top Header Row */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md border-2 border-black bg-[#FFE600] text-xs font-mono font-black text-black shadow-[1.5px_1.5px_0px_0px_#000000]">
                      #{system.number}
                    </span>
                    <span className="text-sm font-black uppercase tracking-tight text-black">
                      {system.name}
                    </span>
                  </div>

                  <span className="rounded-md border border-black bg-[#FAF8F5] px-2 py-0.5 text-[10px] font-mono font-bold uppercase text-black">
                    {system.vibe}
                  </span>
                </div>

                <p className="text-xs font-bold text-black/75 mb-4 leading-relaxed">
                  {system.tagline}{" "}
                  <span className="text-black/50 font-normal">
                    · Best for {system.fit}
                  </span>
                </p>

                {/* THE ACTUAL AUTHENTIC WIDGET CANVAS & SIGNATURE LINK BUTTON */}
                <div className="my-2 rounded-2xl border-2 border-black/20 p-4 transition-all duration-140 overflow-hidden relative">
                  {/* Style 1: Neo-brutalist */}
                  {system.id === "neo-brutalist" && (
                    <div className="space-y-3 bg-[#FFFDF8] p-4 rounded-none border-2 border-black shadow-[4px_4px_0px_0px_#000000]">
                      <div className="flex items-center justify-between text-xs font-mono font-black">
                        <span className="bg-[#FFE600] px-2 py-0.5 border border-black uppercase">
                          {system.sample.badge}
                        </span>
                        <span>01 / 14</span>
                      </div>

                      {/* Signature Neo-Brutalist Link Button */}
                      <button
                        type="button"
                        onClick={(e) => handleLinkClick(system, e)}
                        className="w-full flex items-center justify-between py-3 px-4 bg-[#FFFDF8] border-2 border-black text-black font-black uppercase tracking-wider text-xs shadow-[4px_4px_0px_0px_#000000] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_0px_#000000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#000000] transition-all duration-140 cursor-pointer"
                      >
                        <span className="truncate">{system.sample.title}</span>
                        <ArrowUpRight className="h-4 w-4 stroke-[3] shrink-0 ml-2" />
                      </button>

                      <div className="text-[11px] font-bold text-black/70">
                        {system.sample.subtitle}
                      </div>
                    </div>
                  )}

                  {/* Style 2: Glassmorphism */}
                  {system.id === "glassmorphism" && (
                    <div className="relative rounded-2xl p-4 overflow-hidden bg-gradient-to-tr from-[#6366F1] via-[#8B5CF6] to-[#EC4899] shadow-inner text-white">
                      {/* Ambient background blur orbs */}
                      <div className="absolute -top-10 -right-10 h-28 w-28 rounded-full bg-cyan-400/40 blur-xl" />
                      <div className="absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-pink-500/40 blur-xl" />

                      <div className="relative z-10 space-y-3">
                        <div className="flex items-center justify-between text-xs font-semibold text-white/90">
                          <span className="rounded-full bg-white/20 backdrop-blur-md px-2.5 py-0.5 border border-white/30 text-[10px]">
                            {system.sample.badge}
                          </span>
                          <span className="text-[10px] text-white/80">FROSTED GLASS</span>
                        </div>

                        {/* Signature Glassmorphism Link Button */}
                        <button
                          type="button"
                          onClick={(e) => handleLinkClick(system, e)}
                          className="w-full flex items-center justify-between py-3 px-4 rounded-2xl bg-white/15 backdrop-blur-[20px] saturate-[180%] border border-white/25 text-white shadow-[0_8px_32px_rgba(0,0,0,0.15)] hover:bg-white/25 hover:border-white/50 transition-all duration-140 cursor-pointer text-left"
                        >
                          <div className="min-w-0 pr-2">
                            <div className="text-xs font-bold truncate">
                              {system.sample.title}
                            </div>
                            <div className="text-[10px] text-white/80 truncate">
                              {system.sample.subtitle}
                            </div>
                          </div>
                          <ChevronRight className="h-4 w-4 text-white/80 shrink-0" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Style 3: Neumorphism */}
                  {system.id === "neumorphism" && (
                    <div className="bg-[#E2E8F0] p-4 rounded-2xl neu-extruded space-y-3 text-slate-900">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                        <span className="px-2 py-0.5 rounded-full shadow-[2px_2px_4px_#c8d0dc,-2px_-2px_4px_#ffffff] text-[10px]">
                          {system.sample.badge}
                        </span>
                        <span className="text-[10px] font-mono">EXTRUDED KEY</span>
                      </div>

                      {/* Signature Neumorphic Link Button */}
                      <button
                        type="button"
                        onClick={(e) => handleLinkClick(system, e)}
                        className={`w-full flex items-center justify-between py-3.5 px-4 rounded-xl text-slate-900 font-bold text-xs transition-all duration-140 cursor-pointer bg-[#E2E8F0] ${
                          pressedNeu ? "neu-pressed scale-[0.98]" : "neu-extruded hover:neu-pressed"
                        }`}
                      >
                        <div className="min-w-0 text-left">
                          <div className="truncate text-xs font-bold text-[#111827]">
                            {system.sample.title}
                          </div>
                          <div className="text-[10px] text-slate-600 truncate mt-0.5">
                            {system.sample.subtitle}
                          </div>
                        </div>
                        <div className="h-6 w-6 rounded-full flex items-center justify-center shadow-[2px_2px_4px_#c8d0dc,-2px_-2px_4px_#ffffff] text-slate-700 shrink-0 ml-2">
                          <ChevronRight className="h-3 w-3 stroke-[2.5]" />
                        </div>
                      </button>
                    </div>
                  )}

                  {/* Style 4: Claymorphism */}
                  {system.id === "claymorphism" && (
                    <div className="bg-[#A6FAE2] p-4 rounded-3xl clay-bubble space-y-3 text-slate-900">
                      <div className="flex items-center justify-between text-xs font-black">
                        <span className="rounded-full bg-[#FFE600] px-3 py-0.5 text-[10px] font-black uppercase text-black shadow-[0_4px_8px_rgba(0,0,0,0.1)]">
                          {system.sample.badge}
                        </span>
                        <span className="text-[10px] font-bold text-slate-800">SQUISHY 3D</span>
                      </div>

                      {/* Signature Claymorphism Link Button */}
                      <button
                        type="button"
                        onClick={(e) => handleLinkClick(system, e)}
                        className={`w-full flex items-center justify-between py-3.5 px-5 rounded-full bg-[#FF8E72] text-white font-extrabold text-xs shadow-[0_12px_24px_rgba(255,142,114,0.35),inset_0_-4px_6px_rgba(0,0,0,0.12),inset_0_4px_6px_rgba(255,255,255,0.7)] transition-transform duration-140 cursor-pointer ${
                          claySquish ? "scale-95" : "hover:scale-103 active:scale-95"
                        }`}
                      >
                        <span className="truncate pr-2">{system.sample.title}</span>
                        <span className="flex h-6 w-6 rounded-full bg-white/30 items-center justify-center shrink-0">
                          🍬
                        </span>
                      </button>

                      <div className="text-[11px] font-bold text-slate-700 text-center">
                        {system.sample.subtitle}
                      </div>
                    </div>
                  )}

                  {/* Style 6: Terminal / CRT */}
                  {system.id === "terminal" && (
                    <div className="bg-[#0A0E0A] p-4 rounded-md border border-[#00FF41] crt-scanlines space-y-3 font-mono text-[#00FF41] relative overflow-hidden shadow-[0_0_15px_rgba(0,255,65,0.2)]">
                      <div className="flex items-center justify-between text-[11px] border-b border-[#00FF41]/40 pb-2">
                        <span>root@linkdeck:~#</span>
                        <span className="animate-pulse">[CRT_ONLINE]</span>
                      </div>

                      {/* Signature Terminal Link Button */}
                      <button
                        type="button"
                        onClick={(e) => handleLinkClick(system, e)}
                        className="w-full flex items-center justify-between py-2.5 px-3 bg-[#0A0E0A] border border-[#00FF41]/60 text-xs font-mono text-[#00FF41] hover:bg-[#00FF41]/10 hover:border-[#00FF41] hover:shadow-[0_0_15px_rgba(0,255,65,0.3)] transition-all duration-140 cursor-pointer text-left"
                      >
                        <span className="truncate">{system.sample.title}</span>
                        <span className="animate-pulse ml-2 font-black">_</span>
                      </button>

                      <div className="text-[10px] text-[#00FF41]/70">
                        {system.sample.subtitle}
                      </div>
                    </div>
                  )}

                  {/* Style 7: Swiss / International */}
                  {system.id === "swiss" && (
                    <div className="bg-white p-4 rounded-none border border-black space-y-3 font-sans text-black">
                      <div className="flex items-center justify-between text-xs font-bold uppercase tracking-tight border-b border-black pb-2">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-none bg-[#E30613]" />
                          <span>HELVETICA GRID</span>
                        </div>
                        <span className="font-mono text-[10px]">12-COL</span>
                      </div>

                      {/* Signature Swiss Link Button */}
                      <button
                        type="button"
                        onClick={(e) => handleLinkClick(system, e)}
                        className="w-full flex items-center justify-between py-3 px-1 border-b border-black text-xs font-bold text-black hover:bg-black/5 hover:pl-2 transition-all duration-140 cursor-pointer text-left group/swiss"
                      >
                        <div className="min-w-0 pr-2">
                          <div className="truncate">{system.sample.title}</div>
                          <div className="text-[10px] font-normal text-black/60 truncate">
                            {system.sample.subtitle}
                          </div>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 text-black shrink-0 transition-transform group-hover/swiss:translate-x-1" />
                      </button>
                    </div>
                  )}

                  {/* Style 8: Editorial / Magazine */}
                  {system.id === "editorial" && (
                    <div className="bg-[#FAF7F2] p-4 rounded-sm border border-[#E5DFD5] space-y-3 text-stone-900">
                      <div className="flex items-center justify-between text-xs font-mono text-stone-500 border-b border-stone-300 pb-2">
                        <span className="italic font-serif text-stone-900 text-sm">
                          Quarterly Edition
                        </span>
                        <span>{system.sample.slug}</span>
                      </div>

                      {/* Signature Editorial Link Button */}
                      <button
                        type="button"
                        onClick={(e) => handleLinkClick(system, e)}
                        className="w-full flex items-center justify-between py-3 px-2 border-b border-stone-400 text-left hover:border-black transition-all duration-140 cursor-pointer group/ed"
                      >
                        <div className="min-w-0 pr-2">
                          <h4 className="font-serif text-base text-stone-900 font-normal leading-tight group-hover/ed:italic truncate">
                            {system.sample.title}
                          </h4>
                          <p className="text-[11px] text-stone-600 font-sans mt-0.5 truncate">
                            {system.sample.subtitle}
                          </p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-stone-500 group-hover/ed:text-black shrink-0" />
                      </button>
                    </div>
                  )}

                  {/* Style 13: Cyberpunk / Neon */}
                  {system.id === "cyberpunk" && (
                    <div className="bg-[#0A0A0F] p-4 rounded-md border border-[#00F0FF] space-y-3 font-mono text-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.35)] relative overflow-hidden">
                      <div className="flex items-center justify-between text-[10px] text-[#FF007F]">
                        <span className="font-black">SYS.ONLINE // PING: 4MS</span>
                        <span className="bg-[#FF007F]/20 px-1 border border-[#FF007F]">
                          NEON HUD
                        </span>
                      </div>

                      {/* Signature Cyberpunk Link Button */}
                      <button
                        type="button"
                        onClick={(e) => handleLinkClick(system, e)}
                        className="w-full flex items-center justify-between py-3 px-3 rounded bg-[#0A0A0F] border border-[#00F0FF] text-xs font-mono text-[#00F0FF] shadow-[0_0_12px_rgba(0,240,255,0.3)] hover:border-[#FF007F] hover:text-[#FF007F] hover:shadow-[0_0_18px_rgba(255,0,127,0.5)] transition-all duration-140 cursor-pointer text-left"
                      >
                        <span className="truncate">{system.sample.title}</span>
                        <Zap className="h-3.5 w-3.5 fill-current shrink-0 ml-2" />
                      </button>

                      <div className="text-[10px] text-white/60">
                        {system.sample.subtitle}
                      </div>
                    </div>
                  )}

                  {/* Style 14: Paper / Stationery */}
                  {system.id === "paper" && (
                    <div className="bg-[#FEFAF0] p-4 rounded-sm border border-stone-300 paper-grid space-y-3 text-stone-900 relative">
                      {/* Pinned post-it note tape illusion */}
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 h-4 w-14 bg-amber-100/70 border border-amber-200/90 rotate-1 shadow-sm" />

                      <div className="flex items-center justify-between text-xs border-b border-stone-200 pb-1.5 pt-1">
                        <span className="flex items-center gap-1.5 font-serif font-bold text-stone-800">
                          <span className="h-2 w-2 rounded-full border border-stone-400 bg-stone-100" />
                          <span>Field Notebook</span>
                        </span>
                        <span className="text-[10px] font-mono text-stone-500">
                          {system.sample.slug}
                        </span>
                      </div>

                      {/* Signature Paper Link Button (Rotated Post-it Card) */}
                      <button
                        type="button"
                        onClick={(e) => handleLinkClick(system, e)}
                        className="w-full flex items-center justify-between py-3 px-3 bg-[#FFF785] border border-amber-300 shadow-md text-stone-950 font-serif text-xs -rotate-1 hover:rotate-0 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-140 cursor-pointer text-left"
                      >
                        <div className="min-w-0 pr-2">
                          <div className="font-bold truncate text-stone-900">
                            {system.sample.title}
                          </div>
                          <div className="text-[10px] font-sans text-stone-700 truncate">
                            {system.sample.subtitle}
                          </div>
                        </div>
                        <ArrowUpRight className="h-3.5 w-3.5 text-stone-800 shrink-0" />
                      </button>
                    </div>
                  )}

                  {/* Style 20: Kinetic / Motion-first */}
                  {system.id === "kinetic" && (
                    <div className="bg-[#121214] p-4 rounded-2xl border border-yellow-400/40 animate-kinetic-glow space-y-3 text-white relative overflow-hidden">
                      <div className="flex items-center justify-between text-xs font-mono text-yellow-400">
                        <span className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-yellow-400 animate-ping" />
                          <span>LIVING MOTION</span>
                        </span>
                        <span className="text-[10px] text-white/70">128 BPM</span>
                      </div>

                      {/* Signature Kinetic Link Button */}
                      <button
                        type="button"
                        onClick={(e) => handleLinkClick(system, e)}
                        className="group/kin w-full flex items-center justify-between py-3 px-4 rounded-xl bg-gradient-to-r from-yellow-400/20 via-sky-400/20 to-pink-500/20 border border-yellow-400/50 text-white font-bold text-xs shadow-[0_0_15px_rgba(255,230,0,0.2)] hover:border-yellow-300 hover:shadow-[0_0_25px_rgba(255,230,0,0.5)] transition-all duration-140 cursor-pointer text-left"
                      >
                        <span className="truncate pr-2">{system.sample.title}</span>
                        <div className="animate-radar-pulse flex items-center justify-center h-6 w-6 rounded-full bg-yellow-400 text-black font-black shrink-0 transition-transform group-hover/kin:translate-x-1">
                          <ArrowRight className="h-3 w-3 stroke-[3]" />
                        </div>
                      </button>

                      <div className="text-[10px] font-mono text-white/70 truncate">
                        {system.sample.subtitle}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Card Footer with Rule Inspector & Interaction counter */}
              <div className="mt-4 pt-3 border-t-2 border-black/10 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => setInspectedSystemId(isInspecting ? null : system.id)}
                  className="inline-flex items-center gap-1.5 font-mono font-bold text-black/80 hover:text-black hover:underline cursor-pointer"
                >
                  <Code2 className="h-3.5 w-3.5 stroke-[2.5]" />
                  <span>{isInspecting ? "Hide Rules" : "Inspect Rules"}</span>
                </button>

                <div className="flex items-center gap-2 text-xs font-mono font-bold text-black/60">
                  {clicks > 0 ? (
                    <span className="text-black font-black bg-[#A6FAE2] px-1.5 py-0.5 rounded border border-black">
                      {clicks} clicks fired
                    </span>
                  ) : (
                    <span>Click link button</span>
                  )}
                </div>
              </div>

              {/* Expandable Design Rules Drawer */}
              {isInspecting && (
                <div className="mt-3 p-3.5 rounded-xl border-2 border-black bg-[#FAF8F5] text-xs font-mono space-y-2 animate-in fade-in duration-140">
                  <div className="flex items-center justify-between text-[11px] font-black text-black">
                    <span>DESIGN SPECIFICATIONS:</span>
                    <button
                      type="button"
                      onClick={() => handleCopyTokens(system)}
                      className="inline-flex items-center gap-1 text-[10px] bg-white border border-black rounded px-1.5 py-0.5 hover:bg-[#FFE600] transition-colors"
                    >
                      {copiedId === system.id ? (
                        <>
                          <Check className="h-2.5 w-2.5" />
                          <span>COPIED</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-2.5 w-2.5" />
                          <span>COPY TOKENS</span>
                        </>
                      )}
                    </button>
                  </div>
                  <ul className="list-disc pl-4 space-y-1 text-black/80 text-[11px]">
                    {system.rules.map((rule, idx) => (
                      <li key={idx}>{rule}</li>
                    ))}
                  </ul>
                  {system.killShot && (
                    <div className="p-2 rounded bg-amber-50 border border-amber-300 text-[10px] text-amber-900 font-sans font-medium">
                      ⚠️ <span className="font-bold">Kill Shot:</span> {system.killShot}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 3. Interactive Studio Banner: 80% Rule Callout */}
      <div className="rounded-3xl border-3 sm:border-4 border-black bg-[#FFE600] p-6 sm:p-8 shadow-[8px_8px_0px_0px_#000000] text-center relative overflow-hidden">
        <div className="inline-flex items-center gap-2 rounded-lg border-2 border-black bg-white px-3 py-1 text-xs font-mono font-black uppercase text-black shadow-[2px_2px_0px_0px_#000000] mb-3">
          <Sparkles className="h-3.5 w-3.5 stroke-[2.5]" />
          <span>The 80% Constraint Rule</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-black text-black tracking-tight leading-tight max-w-2xl mx-auto">
          Link buttons are 80% of what users add. Every single style makes them feel native.
        </h3>
        <p className="mt-2 text-sm font-medium text-black/80 max-w-xl mx-auto leading-relaxed">
          Generic platforms just change a background hex code. Linkdeck re-engineers the shadows, borders, font weights, physics, and hover state transitions per aesthetic family.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs font-mono font-black">
          <span className="bg-white border-2 border-black rounded-lg px-3 py-1.5 shadow-[2px_2px_0px_0px_#000000]">
            ✓ 0% CSS BLOAT
          </span>
          <span className="bg-white border-2 border-black rounded-lg px-3 py-1.5 shadow-[2px_2px_0px_0px_#000000]">
            ✓ PURE TAILWIND + REACT
          </span>
          <span className="bg-white border-2 border-black rounded-lg px-3 py-1.5 shadow-[2px_2px_0px_0px_#000000]">
            ✓ WCAG ACCESSIBILITY VERIFIED
          </span>
        </div>
      </div>
    </div>
  );
}
