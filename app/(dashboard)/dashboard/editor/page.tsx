import type { Metadata } from "next";
import { requireUser } from "@/modules/auth/user";
import { db } from "@/lib/db";
import { EditorShell } from "@/components/editor/editor-shell";
import type { WidgetInstance } from "@/modules/widgets/types";

export const metadata: Metadata = {
  title: "Widget Editor — Linkdeck",
  description: "Add, reorder, customize, and preview widgets on your Linkdeck.",
};

export const dynamic = "force-dynamic";

export default async function EditorPage({
  searchParams,
}: {
  searchParams?: Promise<{ pageId?: string; add?: string }>;
}) {
  const { dbUser } = await requireUser();
  const resolvedParams = searchParams ? await searchParams : {};

  const pages = await db.page.findMany({
    where: { user_id: dbUser.id },
    orderBy: [{ is_primary: "desc" }, { created_at: "asc" }],
    include: {
      widgets: {
        orderBy: { position: "asc" },
      },
    },
  });

  const page =
    (resolvedParams?.pageId && pages.find((p) => p.id === resolvedParams.pageId)) ||
    pages[0];

  if (!page) {
    return (
      <div className="flex h-96 items-center justify-center text-sm text-theme-text-muted">
        No active page found.
      </div>
    );
  }

  const serializedWidgets: WidgetInstance[] = page.widgets.map((w) => ({
    id: w.id,
    page_id: w.page_id,
    type: w.type,
    content: (w.content as Record<string, unknown>) || {},
    settings: (w.settings as Record<string, unknown>) || {},
    position: w.position,
    enabled: w.enabled,
    schema_version: w.schema_version,
    created_at: w.created_at,
    updated_at: w.updated_at,
  }));

  return (
    <EditorShell
      page={{
        id: page.id,
        username: page.username,
        title: page.title,
        description: page.description,
        theme: page.theme,
        customization: (page.customization as Record<string, unknown>) || {},
        published: page.published,
      }}
      initialWidgets={serializedWidgets}
      initialAddType={resolvedParams?.add}
    />
  );
}
