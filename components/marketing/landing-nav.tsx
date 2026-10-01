"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

interface LandingNavProps {
  user: { id: string } | null;
}

export function LandingNav({ user }: LandingNavProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 h-14 w-full bg-background/90 backdrop-blur-md transition-fast ${
        scrolled ? "border-b border-border" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-full max-w-5xl items-center justify-between px-6">
        {/* Left: Geometric logo mark + Linkdeck wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 rounded-sm"
        >
          {/* Geometric mark: Two interlocking isometric planes (Link + Deck) */}
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-foreground transition-transform duration-140 ease-out group-hover:scale-105"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="11" height="11" rx="1.5" />
            <rect x="10" y="10" width="11" height="11" rx="1.5" />
          </svg>
          <span className="text-base font-medium tracking-tight text-foreground">
            Linkdeck
          </span>
        </Link>

        {/* Center: Clean anchor links on desktop */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-theme-text-muted">
          <Link href="#progression" className="hover:text-foreground transition-fast">
            Progression
          </Link>
          <Link href="#widgets" className="hover:text-foreground transition-fast">
            Widgets
          </Link>
          <Link href="#themes" className="hover:text-foreground transition-fast">
            Themes
          </Link>
          <Link href="#edge" className="hover:text-foreground transition-fast">
            Edge Architecture
          </Link>
        </nav>

        {/* Right: Actions */}
        <nav className="flex items-center gap-4">
          {user ? (
            <Link
              href="/dashboard"
              className="inline-flex h-9 items-center justify-center rounded-md bg-foreground px-4 text-sm font-medium text-background hover:opacity-85 transition-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
            >
              Dashboard
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-normal text-theme-text-muted hover:text-foreground transition-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 rounded-sm px-2 py-1"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="inline-flex h-9 items-center justify-center rounded-md bg-foreground px-4 text-sm font-medium text-background hover:opacity-85 transition-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
              >
                Get started
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
