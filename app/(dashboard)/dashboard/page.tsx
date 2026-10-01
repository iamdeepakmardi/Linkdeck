import { requireUser } from "@/modules/auth/user";
import { db } from "@/lib/db";
import Link from "next/link";
import { ArrowRight, CheckCircle, Clock, ExternalLink, Globe, Layers, Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const { dbUser } = await requireUser();

  // Retrieve user's page with widgets
  let page = null;
  try {
    page = await db.page.findFirst({
      where: { user_id: dbUser.id },
      include: {
        widgets: {
          orderBy: { position: "asc" },
        },
      },
    });
  } catch (error) {
    console.error("Failed to load page in dashboard:", error);
  }

  const username = page?.username || dbUser.email.split("@")[0];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
      {/* Top Banner / Welcome */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border pb-6">
        <div>
          <h1 className="text-[28px] font-medium tracking-tight text-foreground font-display">
            Welcome back, {dbUser.name || "Creator"}
          </h1>
          <p className="text-[15px] text-theme-text-muted mt-1.5">
            Manage your personal link-in-bio page, widgets, and appearance.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-theme-bg-subtle px-3.5 py-2 text-xs font-medium text-foreground hover:bg-border/60 transition duration-140 ease-out"
          >
            <Globe className="h-3.5 w-3.5 text-theme-text-muted" />
            <span>View Public Page</span>
            <ExternalLink className="h-3 w-3 text-theme-text-muted ml-0.5" />
          </a>

          <Link
            href="/dashboard/profile"
            className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-4 py-2 text-xs font-medium text-background hover:opacity-90 transition duration-140 ease-out"
          >
            Edit Profile
          </Link>
        </div>
      </div>

      {/* Page Overview Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 rounded-2xl border border-border bg-theme-bg-subtle/40 p-6 hover:border-foreground/30 transition-colors duration-140 ease-out">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-theme-text-muted">
                Your Linkdeck
              </span>
              {page?.published ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                  <CheckCircle className="h-2.5 w-2.5" />
                  Published
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-600 dark:text-amber-400">
                  <Clock className="h-2.5 w-2.5" />
                  Draft
                </span>
              )}
            </div>

            {/* 12x12 color swatch per spec (replacing text label) */}
            <div
              className="h-3 w-3 rounded-full border border-border/80 shadow-2xs"
              title={`Theme: ${page?.theme || "clean"}`}
              style={{
                backgroundColor:
                  page?.theme === "terminal"
                    ? "#4ade80"
                    : page?.theme === "warm"
                    ? "#b45309"
                    : page?.theme === "bold"
                    ? "#2563eb"
                    : page?.theme === "soft"
                    ? "#ec4899"
                    : "#111111",
              }}
            />
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="h-16 w-16 rounded-full bg-theme-bg-subtle border border-border flex items-center justify-center text-xl font-bold text-foreground overflow-hidden">
              {dbUser.avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={dbUser.avatar}
                  alt={dbUser.name || username}
                  className="h-full w-full object-cover"
                />
              ) : (
                (dbUser.name || username).charAt(0).toUpperCase()
              )}
            </div>

            <div>
              <h2 className="text-lg font-medium text-foreground">
                {page?.title || `${dbUser.name || username}'s Linkdeck`}
              </h2>
              <p className="text-xs text-theme-text-muted font-mono mt-0.5">
                linkdeck.app/{username}
              </p>
              {page?.description && (
                <p className="text-xs text-theme-text-muted mt-1 line-clamp-1">
                  {page.description}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border">
            <Link
              href="/dashboard/editor"
              className="inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2 text-xs font-medium text-background hover:opacity-90 transition duration-140 ease-out"
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Open Widget Editor</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <Link
              href="/dashboard/profile"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3.5 py-2 text-xs font-medium text-foreground hover:bg-theme-bg-subtle transition duration-140 ease-out"
            >
              Change Username & SEO
            </Link>
          </div>
        </div>

        {/* Bio to Open Page Conversion Banner (Flat, No Gradient) */}
        <div className="rounded-2xl border border-border bg-theme-bg-subtle/40 p-6 flex flex-col justify-between hover:border-foreground/30 transition-colors duration-140 ease-out">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-0.5 text-[10px] font-mono text-theme-text-muted mb-3">
              <Sparkles className="h-3 w-3 text-foreground" />
              <span>Bio Mode → Open Page</span>
            </div>
            <h3 className="font-medium text-foreground text-sm">
              Ready to grow your links into a full website?
            </h3>
            <p className="text-xs text-theme-text-muted mt-2 leading-relaxed">
              Add rich project cards, client testimonial showcases, contact forms, or media galleries. Keep your exact same URL and theme.
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-border">
            <Link
              href="/dashboard/editor"
              className="inline-flex items-center gap-1 text-xs font-medium text-foreground hover:underline"
            >
              <span>Explore expansion widgets</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
