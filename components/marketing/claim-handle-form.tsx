"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import confetti from "canvas-confetti";
import { ArrowRight, Check, Sparkles } from "lucide-react";

export function ClaimHandleForm() {
  const [username, setUsername] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUsername = username.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "");

    // Neo-brutalist punchy confetti
    confetti({
      particleCount: 60,
      spread: 80,
      origin: { y: 0.7 },
      colors: ["#FFE600", "#A6FAE2", "#7DD3FC", "#FF6B8B", "#C4B5FD", "#000000"],
    });

    setTimeout(() => {
      if (cleanUsername) {
        router.push(`/register?username=${encodeURIComponent(cleanUsername)}`);
      } else {
        router.push("/register");
      }
    }, 350);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative flex flex-col sm:flex-row items-stretch justify-center gap-3 w-full max-w-lg mx-auto"
    >
      {/* Neo-Brutalist Input Container */}
      <div className="relative flex-1 flex items-center rounded-xl border-3 border-black bg-white px-4 py-2 shadow-[4px_4px_0px_0px_#000000] focus-within:shadow-[6px_6px_0px_0px_#000000] focus-within:-translate-x-[1px] focus-within:-translate-y-[1px] transition-all duration-140">
        <span className="text-xs sm:text-sm font-mono font-black text-black/50 select-none mr-1">
          linkdeck.app/
        </span>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="yourname"
          aria-label="Desired username"
          className="w-full bg-transparent py-1 text-sm sm:text-base text-black font-mono font-bold placeholder:text-black/35 focus:outline-none"
        />
        {username.length > 2 && (
          <span className="flex items-center gap-1 text-[11px] font-mono font-black text-black bg-[#A6FAE2] border-2 border-black rounded px-2 py-0.5 shadow-[1px_1px_0px_0px_#000000] shrink-0">
            <Check className="h-3 w-3 stroke-[3]" />
            <span>CLAIMABLE</span>
          </span>
        )}
      </div>

      {/* Tactile Neo-Brutalist Submit Button */}
      <button
        type="submit"
        className="inline-flex h-12 sm:h-auto items-center justify-center gap-2 rounded-xl bg-[#FFE600] text-black border-3 border-black px-6 py-2.5 text-xs sm:text-sm font-black uppercase tracking-wider shadow-[4px_4px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all duration-140 shrink-0 cursor-pointer focus-brutal"
      >
        <span>Claim Handle</span>
        <ArrowRight className="h-4 w-4 stroke-[3]" />
      </button>
    </form>
  );
}
