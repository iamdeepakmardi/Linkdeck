import React from "react";
import { type ThemeDefinition } from "@/modules/themes/tokens";
import { Check, ChevronRight, Terminal, Sparkles, Feather, Layers, Box, Cpu } from "lucide-react";

interface ThemeMiniPreviewProps {
  theme: ThemeDefinition;
  className?: string;
  isSelected?: boolean;
}

export function ThemeMiniPreview({
  theme,
  className = "w-[170px] h-[225px]",
  isSelected = false,
}: ThemeMiniPreviewProps) {
  const t = theme.tokens;
  const id = theme.id;

  // Theme-specific styles and rendering
  const isTerminal = id === "terminal";
  const isCyberpunk = id === "cyberpunk";
  const isGlass = id === "glassmorphism";
  const isNeumorphic = id === "neumorphism";
  const isClay = id === "claymorphism";
  const isBold = id === "bold";
  const isSwiss = id === "swiss";
  const isPaper = id === "paper";
  const isEditorial = id === "editorial";
  const isKinetic = id === "kinetic";
  const isMono = id === "mono";
  const isWarm = id === "warm";
  const isSoft = id === "soft";

  let containerBg = t.bg;
  let containerClasses = "border";

  if (isGlass) {
    containerClasses += " bg-gradient-to-br from-[#312e81] via-[#4c0519] to-[#0f172a] text-white";
  } else if (isTerminal) {
    containerClasses += " bg-[#0A0E0A] text-[#00FF41] crt-scanlines font-mono";
  } else if (isCyberpunk) {
    containerClasses += " bg-[#0A0A0F] text-[#00F0FF] font-mono";
  } else if (isPaper) {
    containerClasses += " bg-[#FEFAF0] paper-grid text-stone-900";
  } else if (isClay) {
    containerClasses += " bg-[#E8F8F5] text-slate-900";
  } else if (isNeumorphic) {
    containerClasses += " bg-[#E2E8F0] text-slate-900";
  } else if (isBold) {
    containerClasses += " bg-[#FFFDF8] text-black border-2 border-black";
  } else if (isSwiss) {
    containerClasses += " bg-white text-black border border-black";
  } else if (isEditorial) {
    containerClasses += " bg-[#FAF7F2] text-stone-900";
  } else if (isKinetic) {
    containerClasses += " bg-[#121214] text-white";
  } else if (isMono) {
    containerClasses += " bg-[#18181B] text-[#FAFAFA] font-mono";
  } else if (isWarm) {
    containerClasses += " bg-[#FDFBF7] text-[#2C2420]";
  } else if (isSoft) {
    containerClasses += " bg-[#F8F9FA] text-[#1F2937]";
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden p-3 transition-all duration-140 ease-out text-left select-none group ${
        isSelected
          ? "ring-2 ring-foreground ring-offset-2 ring-offset-background scale-[1.02] shadow-md"
          : "hover:scale-[1.01] hover:border-foreground/40"
      } ${containerClasses} ${className}`}
      style={{
        borderRadius: isBold || isSwiss ? "0px" : isClay ? "22px" : isSoft ? "16px" : t.radius,
        borderColor: isSelected ? t.accent : isBold ? "#000000" : isTerminal ? "#00FF41" : isCyberpunk ? "#00F0FF" : t.border,
        ...(isGlass ? {} : { backgroundColor: containerBg, color: t.text }),
      }}
    >
      {/* Selected Indicator Pill */}
      {isSelected && (
        <div
          className="absolute top-2 right-2 h-4 w-4 rounded-full flex items-center justify-center text-white z-20 shadow-sm"
          style={{ backgroundColor: isTerminal ? "#00FF41" : isCyberpunk ? "#FF007F" : isBold ? "#000000" : t.accent }}
        >
          <Check className="h-2.5 w-2.5 stroke-[3] text-black" style={{ color: isTerminal || isBold ? "#000" : "#fff" }} />
        </div>
      )}

      {/* Top Header Mockup */}
      <div className="flex flex-col items-center text-center pt-0.5">
        {/* Terminal Header */}
        {isTerminal ? (
          <div className="w-full text-left space-y-1">
            <div className="text-[9px] font-mono text-[#00FF41]/70 flex items-center gap-1">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#00FF41] animate-pulse" />
              <span>root@linkdeck:~#</span>
            </div>
            <div className="text-[11px] font-mono font-bold tracking-tight text-[#00FF41]">
              Alex Rivera &gt;
            </div>
          </div>
        ) : isCyberpunk ? (
          <div className="w-full text-left space-y-1">
            <div className="text-[8px] font-mono uppercase tracking-widest text-[#FF007F] flex items-center gap-1">
              <span className="h-1.5 w-1.5 bg-[#FF007F]" />
              <span>SYS.ONLINE // 4MS</span>
            </div>
            <div className="text-[11px] font-mono font-bold text-[#00F0FF] tracking-tight">
              ALEX_RIVERA.EXE
            </div>
          </div>
        ) : isSwiss ? (
          <div className="w-full text-left space-y-0.5">
            <div className="text-[8px] font-mono font-bold uppercase tracking-widest text-[#E30613]">
              01 // INDEX
            </div>
            <div className="text-xs font-black uppercase tracking-tight text-black">
              ALEX RIVERA
            </div>
          </div>
        ) : isBold ? (
          <div className="w-full flex items-center justify-between pb-1 border-b-2 border-black">
            <span className="text-[11px] font-mono font-black uppercase tracking-tight">
              ALEX RIVERA
            </span>
            <span className="h-2.5 w-2.5 bg-[#FFE600] border border-black" />
          </div>
        ) : isPaper ? (
          <div className="flex flex-col items-center">
            <div className="bg-[#FFF785] border border-amber-300/80 px-2 py-0.5 text-[8px] font-mono text-amber-900 rounded-xs -rotate-2 mb-1 shadow-xs">
              ★ NOTE NO. 88
            </div>
            <div className="text-xs font-normal tracking-tight" style={{ fontFamily: t.fontDisplay }}>
              Alex Rivera
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div
              className={`h-7 w-7 rounded-full border mb-1 flex items-center justify-center text-[10px] font-semibold ${
                isClay
                  ? "bg-[#A6FAE2] shadow-inner border-emerald-300 text-slate-800"
                  : isNeumorphic
                  ? "neu-extruded border-none text-slate-800"
                  : isGlass
                  ? "bg-white/20 border-white/30 text-white backdrop-blur-xs"
                  : ""
              }`}
              style={{
                borderColor: isNeumorphic || isClay ? undefined : t.border,
                backgroundColor: isNeumorphic || isClay || isGlass ? undefined : t.bgSubtle,
                color: isGlass ? "#fff" : t.text,
              }}
            >
              AR
            </div>
            <div
              className="text-xs font-medium tracking-tight truncate max-w-[130px]"
              style={{ fontFamily: t.fontDisplay }}
            >
              Alex Rivera
            </div>
          </div>
        )}

        {/* Subtitle / Role */}
        <div
          className="text-[9px] truncate max-w-[130px] opacity-70 mt-0.5"
          style={{
            color: isGlass ? "rgba(255,255,255,0.8)" : isTerminal ? "#00FF41" : isCyberpunk ? "#8E8EA0" : t.textMuted,
            fontFamily: t.fontSans,
          }}
        >
          {theme.name}
        </div>
      </div>

      {/* Signature Link Button Mockup */}
      <div className="w-full my-auto">
        {isTerminal ? (
          <div className="w-full border border-[#00FF41]/60 bg-[#00FF41]/10 px-2 py-1 text-[9px] font-mono text-[#00FF41] flex items-center justify-between rounded-xs">
            <span className="truncate">&gt; ./projects.sh</span>
            <span className="text-[10px] animate-pulse">_</span>
          </div>
        ) : isCyberpunk ? (
          <div className="w-full border border-[#00F0FF] bg-[#00F0FF]/10 cyber-glow px-2 py-1 text-[9px] font-mono text-[#00F0FF] flex items-center justify-between rounded-xs">
            <span className="truncate">PORTAL.OPEN</span>
            <span className="text-[9px] text-[#FF007F]">►</span>
          </div>
        ) : isBold ? (
          <div className="w-full border-2 border-black bg-[#FFE600] text-black px-2 py-1 text-[9px] font-mono font-black uppercase shadow-[2px_2px_0px_#000] flex items-center justify-between">
            <span className="truncate">SELECTED WORK</span>
            <span className="font-mono text-xs">→</span>
          </div>
        ) : isSwiss ? (
          <div className="w-full border-b border-black py-1 text-[9px] font-sans font-bold text-black flex items-center justify-between">
            <span className="truncate">02 // ARCHIVE</span>
            <span className="text-[10px] text-[#E30613]">→</span>
          </div>
        ) : isClay ? (
          <div className="w-full rounded-full bg-[#A6FAE2] clay-bubble px-2.5 py-1 text-[9px] font-bold text-slate-800 flex items-center justify-between">
            <span className="truncate">🍬 Get Assets</span>
            <ChevronRight className="h-2.5 w-2.5 shrink-0 opacity-60" />
          </div>
        ) : isNeumorphic ? (
          <div className="w-full rounded-xl neu-extruded bg-[#E2E8F0] px-2.5 py-1.5 text-[9px] font-bold text-slate-900 flex items-center justify-between">
            <span className="truncate">Mechanical Key</span>
            <ChevronRight className="h-2.5 w-2.5 shrink-0 opacity-50" />
          </div>
        ) : isGlass ? (
          <div className="w-full rounded-xl bg-white/20 backdrop-blur-md border border-white/35 px-2.5 py-1 text-[9px] font-medium text-white flex items-center justify-between shadow-xs">
            <span className="truncate">Translucent Reel</span>
            <ChevronRight className="h-2.5 w-2.5 shrink-0 opacity-80" />
          </div>
        ) : isPaper ? (
          <div className="w-full border border-amber-900/20 bg-amber-50/60 px-2 py-1 text-[9px] rounded-xs font-serif text-amber-950 flex items-center justify-between shadow-xs">
            <span className="truncate italic">Essays &amp; Musings</span>
            <span className="text-[9px] font-mono text-amber-800">§</span>
          </div>
        ) : isEditorial ? (
          <div className="w-full border-t border-b border-stone-300 py-1 text-[9px] text-stone-900 flex items-center justify-between">
            <span className="truncate font-serif italic">Vol. 01 / Monographs</span>
            <span className="text-[9px] text-[#8B261E]">→</span>
          </div>
        ) : (
          <div
            className="w-full flex items-center justify-between px-2 py-1 border text-[9px] transition-all"
            style={{
              borderRadius: isSoft ? "14px" : t.radius,
              borderColor: t.border,
              backgroundColor: t.bgSubtle,
              color: t.text,
              fontFamily: t.fontSans,
            }}
          >
            <span className="truncate font-medium">Selected Work</span>
            <ChevronRight className="h-2.5 w-2.5 shrink-0 opacity-50" />
          </div>
        )}
      </div>

      {/* Mini Feature Slot / Accent Preview */}
      <div
        className={`w-full h-11 overflow-hidden border flex items-center justify-center text-[8px] font-mono ${
          isGlass
            ? "bg-white/10 border-white/20 text-white/80 rounded-lg backdrop-blur-xs"
            : isTerminal
            ? "border-[#00FF41]/40 bg-[#00FF41]/5 text-[#00FF41]/80 rounded-xs"
            : isCyberpunk
            ? "border-[#00F0FF]/40 bg-[#00F0FF]/5 text-[#00F0FF]/80 rounded-xs"
            : isClay
            ? "clay-bubble bg-white/70 border-emerald-200/50 text-slate-600 rounded-xl"
            : isNeumorphic
            ? "neu-pressed bg-[#E2E8F0] border-none text-slate-600 rounded-lg"
            : isBold
            ? "border-2 border-black bg-white text-black font-black"
            : isSwiss
            ? "border border-black bg-white text-black"
            : isPaper
            ? "border border-dashed border-stone-300 bg-amber-50/40 text-stone-600 rounded-xs"
            : isKinetic
            ? "border border-[#FFE600]/40 bg-[#FFE600]/10 text-[#FFE600] animate-kinetic-glow rounded-xl"
            : "rounded-md"
        }`}
        style={{
          borderRadius: isGlass || isClay || isNeumorphic || isBold || isSwiss || isPaper || isKinetic ? undefined : t.radius,
          borderColor: isGlass || isClay || isNeumorphic || isBold || isSwiss || isPaper || isKinetic || isTerminal || isCyberpunk ? undefined : t.border,
          backgroundColor: isGlass || isClay || isNeumorphic || isBold || isSwiss || isPaper || isKinetic || isTerminal || isCyberpunk ? undefined : t.bgSubtle,
          color: isGlass ? "#fff" : isTerminal ? "#00FF41" : isCyberpunk ? "#00F0FF" : t.textMuted,
        }}
      >
        <span className="opacity-70 truncate px-1">
          {isTerminal ? "status: 200 ok" : isCyberpunk ? "NET.CONNECTED" : isGlass ? "frosted 20px" : isClay ? "puffy clay" : isNeumorphic ? "soft extruded" : isBold ? "2PX BRUTAL" : isSwiss ? "HELVETICA" : isPaper ? "ink on paper" : isKinetic ? "live pulse ●" : "live widget"}
        </span>
      </div>

      {/* Bottom Footer Info */}
      <div
        className="flex items-center justify-between pt-1 border-t text-[8px] font-mono mt-1"
        style={{
          borderColor: isGlass ? "rgba(255,255,255,0.15)" : isBold ? "#000" : isTerminal ? "rgba(0,255,65,0.2)" : isCyberpunk ? "rgba(0,240,255,0.2)" : "rgba(0,0,0,0.08)",
          color: isGlass ? "rgba(255,255,255,0.7)" : isTerminal ? "#00FF41" : isCyberpunk ? "#00F0FF" : t.textMuted,
        }}
      >
        <span className="capitalize truncate font-semibold">{theme.id}</span>
        <span
          className="h-2 w-2 rounded-full shrink-0 shadow-xs"
          style={{ backgroundColor: isBold ? "#FFE600" : isSwiss ? "#E30613" : isTerminal ? "#00FF41" : isCyberpunk ? "#FF007F" : t.accent }}
        />
      </div>
    </div>
  );
}
