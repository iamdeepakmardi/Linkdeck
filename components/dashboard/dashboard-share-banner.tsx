"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, QrCode, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";
import { QrModal } from "./qr-modal";

interface DashboardShareBannerProps {
  username: string;
  isPublished: boolean;
}

export function DashboardShareBanner({ username, isPublished }: DashboardShareBannerProps) {
  const [copied, setCopied] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);

  const publicUrl = typeof window !== "undefined"
    ? `${window.location.origin}/${username}`
    : `https://linkdeck.app/${username}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      setCopied(true);
      confetti({
        particleCount: 40,
        spread: 65,
        origin: { y: 0.25, x: 0.5 },
        colors: ["#FFE600", "#A6FAE2", "#7DD3FC", "#FF6B8B", "#000000"],
      });
      setTimeout(() => setCopied(false), 2500);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="rounded-2xl border-3 border-black bg-[#FFE600] p-5 sm:p-6 shadow-[5px_5px_0px_0px_#000000] text-black">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-black bg-white text-black shadow-[2px_2px_0px_0px_#000000]">
            <Sparkles className="h-5 w-5 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-black uppercase text-black">
                Your Public Linkdeck
              </span>
              {isPublished ? (
                <span className="inline-flex items-center gap-1 rounded-md bg-[#A6FAE2] border-2 border-black px-2 py-0.5 text-[10px] font-mono font-black uppercase text-black shadow-[1.5px_1.5px_0px_0px_#000000]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] border border-black animate-pulse" />
                  LIVE ON EDGE
                </span>
              ) : (
                <span className="rounded-md bg-white border-2 border-black px-2 py-0.5 text-[10px] font-mono font-black uppercase text-black shadow-[1.5px_1.5px_0px_0px_#000000]">
                  DRAFT MODE
                </span>
              )}
            </div>
            <p className="text-xs font-mono font-bold text-black/80 mt-1 break-all">
              {publicUrl}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setQrOpen(true)}
            className="flex items-center gap-1.5 rounded-xl border-2 border-black bg-[#A6FAE2] text-black px-3.5 py-2 text-xs font-black uppercase tracking-wider shadow-[3px_3px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140 cursor-pointer"
          >
            <QrCode className="h-3.5 w-3.5 stroke-[2.5]" />
            <span>QR Code</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-xl border-2 border-black bg-white hover:bg-[#FAF8F5] text-black px-4 py-2 text-xs font-black uppercase tracking-wider shadow-[3px_3px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all duration-140 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 stroke-[3] text-black" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy URL</span>
              </>
            )}
          </button>

          <a
            href={`/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-xl border-2 border-black bg-black text-white hover:bg-neutral-800 px-4 py-2 text-xs font-black uppercase tracking-wider shadow-[3px_3px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all duration-140"
          >
            <span>Visit Live</span>
            <ExternalLink className="h-3.5 w-3.5 stroke-[2.5]" />
          </a>
        </div>
      </div>

      <QrModal
        url={publicUrl}
        username={username}
        isOpen={qrOpen}
        onClose={() => setQrOpen(false)}
      />
    </div>
  );
}
