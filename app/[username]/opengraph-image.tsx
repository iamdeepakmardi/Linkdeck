import { ImageResponse } from "next/og";
import { db } from "@/lib/db";
import { getTheme } from "@/modules/themes/tokens";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const normalized = username.toLowerCase();

  let title = `@${normalized}`;
  let subtitle = "Modular links, media & portfolio on Linkdeck";
  let theme = getTheme("clean");

  try {
    const page = await db.page.findUnique({
      where: { username: normalized },
      include: { user: { select: { name: true } } },
    });
    if (page && page.published) {
      title = page.title || page.user?.name || `@${normalized}`;
      subtitle = page.bio || page.description || subtitle;
      theme = getTheme(page.theme);
    }
  } catch {
    // Fallback to clean OG card
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: theme.tokens.bg,
          color: theme.tokens.text,
          border: `12px solid ${theme.tokens.accent}`,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              padding: "8px 18px",
              borderRadius: "999px",
              border: `2px solid ${theme.tokens.border}`,
              backgroundColor: theme.tokens.bgSubtle,
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            @{normalized}
          </div>
          <div style={{ fontSize: 20, color: theme.tokens.textMuted }}>
            {theme.name}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.1 }}>
            {title.slice(0, 60)}
          </div>
          <div
            style={{
              fontSize: 28,
              color: theme.tokens.textMuted,
              lineHeight: 1.35,
              maxWidth: "960px",
            }}
          >
            {subtitle.slice(0, 140)}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: `2px solid ${theme.tokens.border}`,
            paddingTop: "24px",
            fontSize: 22,
            color: theme.tokens.textMuted,
          }}
        >
          <span>linkdeck.dev/{normalized}</span>
          <span style={{ color: theme.tokens.accent, fontWeight: 700 }}>Linkdeck</span>
        </div>
      </div>
    ),
    size
  );
}
