import React from "react";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, Sparkles, Zap } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen w-full bg-[#FAF8F5] text-black font-sans neo-grid selection:bg-[#FFE600] selection:text-black">
      {/* Left Pane: Form Container */}
      <div className="flex flex-1 flex-col justify-center px-4 py-10 sm:px-8 lg:px-12 relative z-10">
        <div className="mx-auto w-full max-w-[460px]">
          {children}
        </div>
      </div>

      {/* Right Pane: Production Neo-Brutalist Feature Showcase (No dummy iframes) */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between border-l-3 border-black bg-[#FFE600] p-12 relative overflow-hidden select-none">
        {/* Top Header Pill */}
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border-2 border-black bg-white px-3.5 py-1.5 text-xs font-mono font-black uppercase text-black shadow-[2px_2px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140"
          >
            <span>← Back to Linkdeck.app</span>
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-lg border-2 border-black bg-[#A6FAE2] px-3 py-1 text-xs font-mono font-black uppercase text-black shadow-[2px_2px_0px_0px_#000000]">
            <Sparkles className="h-3.5 w-3.5 stroke-[2.5]" />
            <span>Edge Native v2.5</span>
          </span>
        </div>

        {/* Center Showcase Card */}
        <div className="my-auto max-w-lg space-y-6">
          <div className="rounded-3xl border-3 border-black bg-white p-8 shadow-[8px_8px_0px_0px_#000000] space-y-5">
            <span className="inline-block rounded-md border-2 border-black bg-[#7DD3FC] px-2.5 py-0.5 text-xs font-mono font-black uppercase text-black shadow-[1.5px_1.5px_0px_0px_#000000]">
              WHY CREATORS SWITCH
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight leading-snug">
              Start with a link.
              <br />
              Leave with a high-converting website.
            </h2>
            <p className="text-sm font-medium text-black/80 leading-relaxed">
              Linkdeck gives creators, developers, and designers modular bento widgets without ads, tracking pixels, or single-column limitations.
            </p>

            <div className="space-y-3 pt-2 border-t-2 border-black/10">
              <div className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-black bg-[#A6FAE2] text-black">
                  <Zap className="h-3.5 w-3.5 stroke-[3]" />
                </span>
                <div>
                  <div className="text-xs font-black uppercase text-black">Sub-8ms Edge Response</div>
                  <div className="text-xs font-medium text-black/70">Compiled to lightweight V8 isolates in 300+ cities globally.</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-black bg-[#FF6B8B] text-black">
                  <ShieldCheck className="h-3.5 w-3.5 stroke-[3]" />
                </span>
                <div>
                  <div className="text-xs font-black uppercase text-black">Zero Tracking Cookies</div>
                  <div className="text-xs font-medium text-black/70">Cryptographic daily hashes protect visitor privacy and honor DNT.</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-black bg-[#C4B5FD] text-black">
                  <CheckCircle2 className="h-3.5 w-3.5 stroke-[3]" />
                </span>
                <div>
                  <div className="text-xs font-black uppercase text-black">15 Modular Widgets</div>
                  <div className="text-xs font-medium text-black/70">Embed audio, project cards, galleries, custom forms, and tip jars.</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Status Sticker */}
        <div className="flex items-center justify-between rounded-xl border-2 border-black bg-white p-3.5 shadow-[3px_3px_0px_0px_#000000]">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#10B981] border border-black animate-pulse" />
            <span className="text-xs font-mono font-black uppercase text-black">
              Cloudflare Edge Active · 300+ PoPs
            </span>
          </div>
          <span className="text-xs font-bold text-black/70">100% Uptime</span>
        </div>
      </div>
    </main>
  );
}
