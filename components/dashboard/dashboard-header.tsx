"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Check,
  Copy,
  ExternalLink,
  Inbox,
  LayoutDashboard,
  Layers,
  LogOut,
  Sparkles,
  User,
} from "lucide-react";
import { useState } from "react";
import confetti from "canvas-confetti";

interface DashboardHeaderProps {
  username: string;
  userEmail: string;
  userName: string | null;
  hasPublishedPage: boolean;
  signOutAction: () => Promise<void>;
}

export function DashboardHeader({
  username,
  userEmail,
  userName,
  hasPublishedPage,
  signOutAction,
}: DashboardHeaderProps) {
  const pathname = usePathname();
  const [copied, setCopied] = useState(false);

  const navItems = [
    { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/editor", label: "Editor", icon: Layers },
    { href: "/dashboard/profile", label: "Profile", icon: User },
    { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
    { href: "/dashboard/submissions", label: "Inbox", icon: Inbox },
  ];

  const handleCopyLink = async () => {
    const url = `${window.location.origin}/${username}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      confetti({
        particleCount: 25,
        spread: 45,
        origin: { y: 0.1, x: 0.85 },
        colors: ["#a855f7", "#ec4899", "#3b82f6", "#10b981"],
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070709]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Left: Brand + Nav */}
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="flex items-center gap-2.5 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 via-indigo-600 to-fuchsia-500 text-white font-mono text-xs font-bold shadow-[0_0_15px_-3px_rgba(168,85,247,0.4)] transition-transform group-hover:scale-105">
              LD
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-display font-medium text-lg tracking-tight text-white">
                Linkdeck
              </span>
              <span className="rounded-full bg-purple-500/10 border border-purple-500/20 px-1.5 py-0.2 text-[9px] font-mono text-purple-300">
                PRO
              </span>
            </div>
          </Link>

          {/* Desktop Nav Tabs */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/dashboard"
                  ? pathname === "/dashboard"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? "bg-white/10 text-white shadow-sm border border-white/10"
                      : "text-neutral-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${isActive ? "text-purple-400" : "text-neutral-400"}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right: Quick actions */}
        <div className="flex items-center gap-3">
          {/* Quick Copy Link Pill */}
          <button
            onClick={handleCopyLink}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1.5 text-xs font-mono text-purple-300 hover:bg-purple-500/20 transition group"
            title="Click to copy public link"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-white/80 group-hover:text-white">/{username}</span>
            {copied ? (
              <Check className="h-3 w-3 text-emerald-400 ml-0.5" />
            ) : (
              <Copy className="h-3 w-3 text-purple-400 group-hover:scale-110 transition" />
            )}
          </button>

          {/* Live External View Link */}
          <a
            href={`/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-neutral-300 hover:text-white hover:bg-white/10 transition"
          >
            <span>Live</span>
            <ExternalLink className="h-3 w-3 text-neutral-400" />
          </a>

          {/* User Avatar + Sign out */}
          <div className="flex items-center gap-2 border-l border-white/10 pl-3">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center text-xs font-bold text-white shadow-sm">
                {(userName || username)[0].toUpperCase()}
              </div>
              <div className="hidden lg:flex flex-col text-left">
                <span className="text-xs font-medium text-white truncate max-w-[100px]">
                  {userName || username}
                </span>
                <span className="text-[10px] text-neutral-400 font-mono truncate max-w-[100px]">
                  {userEmail}
                </span>
              </div>
            </div>

            <form action={signOutAction}>
              <button
                type="submit"
                title="Sign out"
                className="rounded-lg p-1.5 text-neutral-400 hover:text-white hover:bg-white/10 transition"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Sub Navigation */}
      <div className="flex md:hidden border-t border-white/5 px-3 py-2 gap-1 overflow-x-auto text-xs bg-[#09090d]/90">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium ${
                isActive
                  ? "bg-white/10 text-white border border-white/10"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </header>
  );
}
