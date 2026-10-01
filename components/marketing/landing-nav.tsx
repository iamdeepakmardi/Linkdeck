"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, Sparkles, X } from "lucide-react";

interface LandingNavProps {
  user: { id: string } | null;
}

export function LandingNav({ user }: LandingNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-[#FAF8F5] transition-all duration-140 border-b-2 md:border-b-3 border-black ${
        scrolled ? "shadow-[0_4px_0_0_#000000]" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Left: Geometric logo mark + Linkdeck wordmark + brutal badge */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="group flex items-center gap-2.5 focus-brutal rounded-md"
            aria-label="Linkdeck Home"
          >
            {/* Neo Brutalist Logo Box */}
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-black bg-[#FFE600] shadow-[2px_2px_0px_0px_#000000] group-hover:translate-x-[1px] group-hover:translate-y-[1px] group-hover:shadow-none transition-all duration-140">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-black"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="10" height="10" rx="1.5" />
                <rect x="11" y="11" width="10" height="10" rx="1.5" />
              </svg>
            </div>
            <span className="text-xl font-black tracking-tight text-black">
              LINKDECK
            </span>
          </Link>

          <span className="hidden sm:inline-flex items-center gap-1 rounded-md border-2 border-black bg-[#A6FAE2] px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-black shadow-[1.5px_1.5px_0px_0px_#000000]">
            <Sparkles className="h-2.5 w-2.5" />
            v2.5
          </span>
        </div>

        {/* Center: Neo-brutalist anchor links on desktop */}
        <nav className="hidden md:flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-black">
          <Link
            href="#widgets"
            className="rounded-md border-2 border-transparent px-3 py-1.5 hover:border-black hover:bg-[#FFE600] hover:shadow-[2px_2px_0px_0px_#000000] transition-all duration-140"
          >
            Widgets
          </Link>
          <Link
            href="#craft"
            className="rounded-md border-2 border-transparent px-3 py-1.5 hover:border-black hover:bg-[#7DD3FC] hover:shadow-[2px_2px_0px_0px_#000000] transition-all duration-140"
          >
            Craft
          </Link>
          <Link
            href="#themes"
            className="rounded-md border-2 border-transparent px-3 py-1.5 hover:border-black hover:bg-[#FF6B8B] hover:shadow-[2px_2px_0px_0px_#000000] transition-all duration-140"
          >
            Themes
          </Link>
          <Link
            href="#compare"
            className="rounded-md border-2 border-transparent px-3 py-1.5 hover:border-black hover:bg-[#C4B5FD] hover:shadow-[2px_2px_0px_0px_#000000] transition-all duration-140"
          >
            Compare
          </Link>
          <Link
            href="#faq"
            className="rounded-md border-2 border-transparent px-3 py-1.5 hover:border-black hover:bg-[#A6FAE2] hover:shadow-[2px_2px_0px_0px_#000000] transition-all duration-140"
          >
            FAQ
          </Link>
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <Link
            href="/deepakmardi22"
            className="hidden sm:inline-flex items-center gap-1 rounded-lg border-2 border-black bg-white px-3 py-1.5 text-xs font-bold text-black shadow-[2px_2px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140"
          >
            <span>Live Demo</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          {user ? (
            <Link
              href="/dashboard"
              className="inline-flex h-9 items-center justify-center rounded-lg border-2 border-black bg-[#FFE600] px-4 text-xs font-black uppercase tracking-wider text-black shadow-[3px_3px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none active:translate-x-[3px] active:translate-y-[3px] transition-all duration-140 focus-brutal"
            >
              Dashboard
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden sm:inline-flex text-xs font-bold uppercase tracking-wider text-black hover:underline px-2 py-1"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="inline-flex h-9 sm:h-10 items-center justify-center rounded-lg border-2 border-black bg-[#FFE600] px-3.5 sm:px-4 text-xs font-black uppercase tracking-wider text-black shadow-[3px_3px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none active:translate-x-[3px] active:translate-y-[3px] transition-all duration-140 focus-brutal"
              >
                Get Started
              </Link>
            </>
          )}

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-lg border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all duration-140"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t-2 border-black bg-[#FAF8F5] px-4 py-4 space-y-2 shadow-[0_4px_0_0_#000000]">
          <Link
            href="#widgets"
            onClick={() => setMobileMenuOpen(false)}
            className="block rounded-lg border-2 border-black bg-white px-4 py-2 text-sm font-bold text-black shadow-[2px_2px_0px_0px_#000000]"
          >
            ⚡ Widgets
          </Link>
          <Link
            href="#craft"
            onClick={() => setMobileMenuOpen(false)}
            className="block rounded-lg border-2 border-black bg-white px-4 py-2 text-sm font-bold text-black shadow-[2px_2px_0px_0px_#000000]"
          >
            🎨 Craft Solutions
          </Link>
          <Link
            href="#themes"
            onClick={() => setMobileMenuOpen(false)}
            className="block rounded-lg border-2 border-black bg-white px-4 py-2 text-sm font-bold text-black shadow-[2px_2px_0px_0px_#000000]"
          >
            🌈 8 Themes
          </Link>
          <Link
            href="#compare"
            onClick={() => setMobileMenuOpen(false)}
            className="block rounded-lg border-2 border-black bg-white px-4 py-2 text-sm font-bold text-black shadow-[2px_2px_0px_0px_#000000]"
          >
            📊 Feature Comparison
          </Link>
          <Link
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="block rounded-lg border-2 border-black bg-white px-4 py-2 text-sm font-bold text-black shadow-[2px_2px_0px_0px_#000000]"
          >
            ❓ FAQ
          </Link>
          <div className="pt-2 flex items-center justify-between border-t-2 border-black">
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-bold uppercase text-black hover:underline"
            >
              Sign In
            </Link>
            <Link
              href="/deepakmardi22"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-md border-2 border-black bg-[#A6FAE2] px-3 py-1 text-xs font-bold text-black shadow-[2px_2px_0px_0px_#000000]"
            >
              Live Demo →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
