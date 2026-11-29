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
  Users,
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
    { href: "/dashboard/audience", label: "Audience", icon: Users },
    { href: "/dashboard/submissions", label: "Inbox", icon: Inbox },
  ];

  const handleCopyLink = async () => {
    const url = `${window.location.origin}/${username}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.1, x: 0.8 },
        colors: ["#FFE600", "#A6FAE2", "#7DD3FC", "#FF6B8B", "#000000"],
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b-3 border-black bg-white select-none">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Left: Brand + Nav */}
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="flex items-center gap-2.5 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-black bg-[#FFE600] text-black font-black text-sm shadow-[2px_2px_0px_0px_#000000] group-hover:translate-x-[1px] group-hover:translate-y-[1px] group-hover:shadow-none transition-all duration-140">
              LD
            </div>
            <div className="flex items-center gap-2">
              <span className="font-black text-xl tracking-tight text-black">
                LINKDECK
              </span>
              <span className="hidden sm:inline-flex rounded-md bg-[#A6FAE2] border-2 border-black px-1.5 py-0.5 text-[9px] font-mono font-black uppercase text-black shadow-[1.5px_1.5px_0px_0px_#000000]">
                STUDIO
              </span>
            </div>
          </Link>

          {/* Desktop Nav Tabs */}
          <nav className="hidden md:flex items-center gap-1.5">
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
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-black uppercase tracking-wider transition-all duration-140 ${
                    isActive
                      ? "bg-[#FFE600] text-black border-2 border-black shadow-[2px_2px_0px_0px_#000000] -translate-y-0.5"
                      : "text-black/70 hover:text-black hover:bg-[#FAF8F5] border-2 border-transparent"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 stroke-[2.5]" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right: Quick actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Quick Copy Link Pill */}
          <button
            onClick={handleCopyLink}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border-2 border-black bg-[#A6FAE2] px-3 py-1.5 text-xs font-mono font-black text-black shadow-[2px_2px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140 cursor-pointer"
            title="Click to copy public link"
          >
            <span className="h-2 w-2 rounded-full bg-[#10B981] border border-black animate-pulse" />
            <span>/{username}</span>
            {copied ? (
              <Check className="h-3 w-3 stroke-[3]" />
            ) : (
              <Copy className="h-3 w-3 opacity-60" />
            )}
          </button>

          {/* Live External View Link */}
          <a
            href={`/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border-2 border-black bg-white px-2.5 py-1.5 text-xs font-black uppercase text-black shadow-[2px_2px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140"
          >
            <span>Live</span>
            <ExternalLink className="h-3 w-3 stroke-[3]" />
          </a>

          {/* User Avatar + Sign out */}
          <div className="flex items-center gap-2 border-l-2 border-black/10 pl-2.5">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg border-2 border-black bg-[#C4B5FD] flex items-center justify-center text-xs font-black text-black shadow-[1.5px_1.5px_0px_0px_#000000]">
                {(userName || username)[0].toUpperCase()}
              </div>
              <div className="hidden lg:flex flex-col text-left leading-tight">
                <span className="text-xs font-black text-black truncate max-w-[110px]">
                  {userName || username}
                </span>
                <span className="text-[10px] text-black/60 font-mono truncate max-w-[110px]">
                  {userEmail}
                </span>
              </div>
            </div>

            <form action={signOutAction}>
              <button
                type="submit"
                title="Sign out"
                className="h-8 w-8 rounded-lg border-2 border-black bg-white flex items-center justify-center text-black shadow-[1.5px_1.5px_0px_0px_#000000] hover:bg-[#FF6B8B] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140 cursor-pointer"
              >
                <LogOut className="h-4 w-4 stroke-[2.5]" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Sub Navigation */}
      <div className="flex md:hidden border-t-2 border-black px-3 py-2 gap-1.5 overflow-x-auto text-xs bg-[#FAF8F5]">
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
              className={`flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-black uppercase transition-all duration-140 ${
                isActive
                  ? "bg-[#FFE600] text-black border-2 border-black shadow-[1.5px_1.5px_0px_0px_#000000]"
                  : "text-black/70 hover:text-black"
              }`}
            >
              <Icon className="h-3.5 w-3.5 stroke-[2.5]" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </header>
  );
}
