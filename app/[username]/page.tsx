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
import { isWidgetActiveAt } from "@/modules/widgets/lifecycle";
import { GatedWidgetShell } from "@/components/widgets/gated-widget-shell";
import { resolveTheme, getThemeAtmosphereClasses } from "@/modules/themes/tokens";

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
      <main className="flex min-h-screen flex-col items-center justify-center p-6 text-center bg-[#FAF8F5] text-black">
        <div className="mx-auto max-w-md w-full border-4 border-black bg-white p-8 shadow-[8px_8px_0px_#000]">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center border-2 border-black bg-[#FFE600] shadow-[3px_3px_0px_#000]">
            <Lock className="h-6 w-6 text-black stroke-[2.5]" />
          </div>
          <span className="border border-black bg-black text-white px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider">
            Private Draft Mode
          </span>
          <h1 className="mt-3 text-2xl font-black uppercase tracking-tight text-black">
            @{normalizedUsername}
          </h1>
          <p className="mt-2 text-sm font-medium text-neutral-700">
            This Linkdeck has not been published to the edge network yet. Check back soon!
          </p>
          <div className="mt-6 border-t-2 border-black pt-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 border-2 border-black bg-[#A6FAE2] px-5 py-2.5 text-xs font-black uppercase tracking-wider text-black shadow-[3px_3px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-140"
            >
              <span>Create your own Linkdeck</span>
              <span className="font-mono">→</span>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const customization = (page.customization as Record<string, string | undefined>) || {};

  const activeWidgets = page.widgets.filter((w) => isWidgetActiveAt(w));

  return (
    <main
      data-theme={page.theme || "clean"}
      data-button-style={customization.buttonStyle || "theme"}
      style={resolveTheme(page.theme, customization)}
      className={`min-h-screen px-4 py-12 transition-colors selection:bg-theme-text selection:text-theme-bg noise-bg ${getThemeAtmosphereClasses(
        page.theme
      )}`}
    >
      <AnalyticsBeacon pageId={page.id} />
      <div className="mx-auto w-full max-w-[var(--max-width,640px)] flex flex-col items-center">
        {/* Render widgets in configured order (2-column Bento grid on md+) */}
        <div
          className="w-full grid grid-cols-1 md:grid-cols-2"
          style={{ gap: "var(--space-widget, 20px)" }}
        >
          {activeWidgets.length === 0 ? (
            <div className="md:col-span-2 rounded-2xl border border-theme-border bg-theme-bg-subtle p-8 text-center text-xs text-theme-text-muted">
              No content published yet.
            </div>
          ) : (
            activeWidgets.map((widget) => {
              const def = getWidgetDefinition(widget.type);
              if (!def) {
                // Gracefully skip unknown widget types (§6)
                return null;
              }

              const rawSettings = (widget.settings as Record<string, unknown>) || {};
              const gateType = rawSettings._gateType as string | undefined;
              const gateLabel = rawSettings._gateLabel as string | undefined;
              const colSpanClass =
                rawSettings._width === "half" ? "md:col-span-1" : "md:col-span-2";

              const validContent = validateWidgetContent(
                widget.type,
                widget.content,
                widget.schema_version
              );
              const validSettings = validateWidgetSettings(widget.type, widget.settings);

              if (gateType === "passcode") {
                return (
                  <div
                    key={widget.id}
                    data-widget-id={widget.id}
                    className={`w-full ${colSpanClass}`}
                  >
                    <GatedWidgetShell
                      widgetId={widget.id}
                      pageId={widget.page_id}
                      widgetType={widget.type}
                      gateType="passcode"
                      gateLabel={gateLabel}
                    />
                  </div>
                );
              }

              if (gateType === "age18") {
                return (
                  <div
                    key={widget.id}
                    data-widget-id={widget.id}
                    className={`w-full ${colSpanClass}`}
                  >
                    <GatedWidgetShell
                      widgetId={widget.id}
                      pageId={widget.page_id}
                      widgetType={widget.type}
                      gateType="age18"
                      gateLabel={gateLabel}
                      content={validContent}
                      settings={validSettings}
                    />
                  </div>
                );
              }

              const RendererComponent = def.Renderer;
              return (
                <div
                  key={widget.id}
                  data-widget-id={widget.id}
                  className={`w-full ${colSpanClass}`}
                >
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

        {/* Sleek Creator Pill Footer (respects hide_branding) */}
        {!page.hide_branding && (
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
        )}
      </div>
    </main>
  );
}
