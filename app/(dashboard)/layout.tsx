import { requireUser } from "@/modules/auth/user";
import { db } from "@/lib/db";
import Link from "next/link";
import { signOutAction } from "@/modules/auth/actions";
import {
  BarChart3,
  ExternalLink,
  Inbox,
  LayoutGrid,
  LogOut,
  User,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { dbUser } = await requireUser();

  // Find user's active page for preview link
  let userPage = null;
  try {
    userPage = await db.page.findFirst({
      where: { user_id: dbUser.id },
      select: { id: true, username: true, published: true },
    });
  } catch (error) {
    console.error("Failed to fetch user page for layout:", error);
  }

  const username = userPage?.username || dbUser.email.split("@")[0];

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Dashboard Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-6">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 font-bold tracking-tight text-lg text-foreground"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-foreground text-background text-xs font-mono">
                LD
              </span>
              <span>Linkdeck</span>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              <Link
                href="/dashboard"
                className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium text-foreground hover:bg-theme-bg-subtle transition-colors"
              >
                <LayoutGrid className="h-4 w-4 text-theme-text-muted" />
                <span>Editor</span>
              </Link>

              <Link
                href="/dashboard/profile"
                className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium text-theme-text-muted hover:text-foreground hover:bg-theme-bg-subtle transition-colors"
              >
                <User className="h-4 w-4" />
                <span>Profile</span>
              </Link>

              <Link
                href="/dashboard/analytics"
                className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium text-theme-text-muted hover:text-foreground hover:bg-theme-bg-subtle transition-colors"
              >
                <BarChart3 className="h-4 w-4" />
                <span>Analytics</span>
              </Link>

              <Link
                href="/dashboard/submissions"
                className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium text-theme-text-muted hover:text-foreground hover:bg-theme-bg-subtle transition-colors"
              >
                <Inbox className="h-4 w-4" />
                <span>Inbox</span>
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {userPage && (
              <a
                href={`/${username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-border bg-theme-bg-subtle px-3 py-1.5 text-xs font-medium text-foreground hover:bg-border/60 transition"
              >
                <span>/{username}</span>
                <ExternalLink className="h-3.5 w-3.5 text-theme-text-muted" />
              </a>
            )}

            <div className="flex items-center gap-2 border-l border-border pl-3">
              <div className="hidden sm:flex flex-col text-right">
                <span className="text-xs font-semibold text-foreground truncate max-w-[120px]">
                  {dbUser.name || username}
                </span>
                <span className="text-[10px] text-theme-text-muted truncate max-w-[120px]">
                  {dbUser.email}
                </span>
              </div>

              <form action={signOutAction}>
                <button
                  type="submit"
                  title="Sign out"
                  className="rounded-lg p-2 text-theme-text-muted hover:text-foreground hover:bg-theme-bg-subtle transition"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Mobile Sub Navigation */}
        <div className="flex md:hidden border-t border-border px-4 py-2 gap-1 overflow-x-auto">
          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-foreground"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>Editor</span>
          </Link>
          <Link
            href="/dashboard/profile"
            className="flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-theme-text-muted"
          >
            <User className="h-3.5 w-3.5" />
            <span>Profile</span>
          </Link>
          <Link
            href="/dashboard/analytics"
            className="flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-theme-text-muted"
          >
            <BarChart3 className="h-3.5 w-3.5" />
            <span>Analytics</span>
          </Link>
          <Link
            href="/dashboard/submissions"
            className="flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-theme-text-muted"
          >
            <Inbox className="h-3.5 w-3.5" />
            <span>Inbox</span>
          </Link>
        </div>
      </header>

      {/* Dashboard Body */}
      <main className="flex-1">{children}</main>
    </div>
  );
}
