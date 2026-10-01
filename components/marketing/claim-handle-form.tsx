"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

export function ClaimHandleForm() {
  const [username, setUsername] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUsername = username.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "");
    if (cleanUsername) {
      router.push(`/register?username=${encodeURIComponent(cleanUsername)}`);
    } else {
      router.push("/register");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-md mx-auto"
    >
      <div className="relative flex-1 w-full flex items-center rounded-lg border border-border bg-background focus-within:border-foreground transition-fast">
        <span className="pl-3.5 pr-1 text-xs font-mono text-theme-text-muted select-none">
          linkdeck.dev/
        </span>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="yourname"
          aria-label="Desired username"
          className="w-full bg-transparent py-2.5 pr-3 text-sm text-foreground placeholder:text-theme-text-muted/50 focus:outline-none font-mono"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-foreground px-5 text-sm font-medium text-background hover:opacity-85 transition-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 shrink-0"
      >
        <span>Claim Linkdeck</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
