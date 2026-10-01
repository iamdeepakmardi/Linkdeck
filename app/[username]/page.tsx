import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { db } from "@/lib/db";
import Link from "next/link";
import { Lock } from "lucide-react";
import { AnalyticsBeacon } from "@/components/analytics/beacon";
import {
  getWidgetDefinition,
  validateWidgetContent,
  validateWidgetSettings,
} from "@/modules/widgets/registry";
import { resolveTheme } from "@/modules/themes/tokens";

interface PublicPageProps {
  params: Promise<{
    username: string;
  }>;
}

export async function generateMetadata({ params }: PublicPageProps): Promise<Metadata> {
  const { username } = await params;
  const normalizedUsername = username.toLowerCase();

  try {
    const page = await db.page.findUnique({
      where: { username: normalizedUsername },
      include: { user: true },
    });

    if (!page || !page.published) {
      return {
        title: "Page Not Found — Linkdeck",
        robots: { index: false, follow: false },
      };
    }

    const title = page.title || `${page.user?.name || username} (@${username}) — Linkdeck`;
    const description = page.description || `Check out @${username}'s Linkdeck.`;

    return {
      title,
      description,
      alternates: {
        canonical: `/${username}`,
      },
      openGraph: {
        title,
        description,
        type: "profile",
        username,
      },
      twitter: {
        card: "summary",
        title,
        description,
      },
    };
  } catch {
    return {
      title: `@${username} — Linkdeck`,
    };
  }
}

export default async function PublicPage({ params }: PublicPageProps) {
  const { username } = await params;
  const normalizedUsername = username.toLowerCase();

  let page = null;
  try {
    page = await db.page.findUnique({
      where: { username: normalizedUsername },
      include: {
        user: true,
        widgets: {
          where: { enabled: true },
          orderBy: { position: "asc" },
        },
      },
    });
  } catch (error) {
    console.error(`Failed to load page for @${normalizedUsername}:`, error);
  }

  if (!page) {
    notFound();
  }

  if (!page.published) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-6 text-center bg-[#070709] text-white">
        <div className="mx-auto max-w-sm rounded-3xl border border-white/10 bg-[#0e0e13] p-8 shadow-xl">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 border border-white/10">
            <Lock className="h-5 w-5 text-neutral-400" />
          </div>
          <h1 className="text-xl font-bold text-white">Draft Page</h1>
          <p className="mt-2 text-sm text-neutral-400">
            @{normalizedUsername} has not published their page yet. Check back soon!
          </p>
          <div className="mt-6 border-t border-white/10 pt-4">
            <Link
              href="/"
              className="text-xs font-semibold text-purple-400 hover:text-purple-300 transition"
            >
              Create your own Linkdeck →
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      data-theme={page.theme || "clean"}
      style={resolveTheme(page.theme, (page.customization as any) || undefined)}
      className="min-h-screen bg-theme-bg text-theme-text px-4 py-12 transition-colors selection:bg-theme-text selection:text-theme-bg noise-bg"
    >
      <AnalyticsBeacon pageId={page.id} />
      <div className="mx-auto w-full max-w-[var(--max-width,640px)] flex flex-col items-center">
        {/* Render widgets in configured order */}
        <div className="w-full flex flex-col gap-8">
          {page.widgets.length === 0 ? (
            <div className="rounded-2xl border border-theme-border bg-theme-bg-subtle p-8 text-center text-xs text-theme-text-muted">
              No content published yet.
            </div>
          ) : (
            page.widgets.map((widget) => {
              const def = getWidgetDefinition(widget.type);
              if (!def) {
                // Gracefully skip unknown widget types (§6)
                return null;
              }

              const validContent = validateWidgetContent(
                widget.type,
                widget.content,
                widget.schema_version
              );
              const validSettings = validateWidgetSettings(widget.type, widget.settings);

              const RendererComponent = def.Renderer;
              return (
                <div key={widget.id} data-widget-id={widget.id} className="w-full">
                  <RendererComponent
                    content={validContent}
                    settings={validSettings}
                    isEditorPreview={false}
                    widgetId={widget.id}
                    pageId={widget.page_id}
                  />
                </div>
              );
            })
          )}
        </div>

        {/* Sleek Creator Pill Footer */}
        <footer className="mt-16 text-center flex flex-col items-center gap-3">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full border border-theme-border/60 bg-theme-bg-subtle/80 px-4 py-1.5 text-xs font-mono text-theme-text-muted hover:text-theme-text hover:border-theme-text/40 shadow-sm transition-all duration-140 ease-out"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-purple-500 group-hover:scale-125 transition-transform" />
            <span>Built with <strong className="font-semibold text-theme-text">Linkdeck</strong></span>
            <span className="text-[10px] text-theme-text-muted group-hover:translate-x-0.5 transition-transform">→</span>
          </Link>
        </footer>
      </div>
    </main>
  );
}
