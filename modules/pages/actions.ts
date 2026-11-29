"use server";

import { requireUser } from "@/modules/auth/user";
import { db } from "@/lib/db";
import { usernameSchema } from "@/modules/profile/schema";
import { purgePublicPageCache } from "@/lib/cache";
import { getPlanLimits, type PlanTier } from "@/modules/billing/entitlements";
import type { Prisma } from "@prisma/client";

export async function getActivePageForUser(userId: string, requestedPageId?: string | null) {
  const pages = await db.page.findMany({
    where: { user_id: userId },
    orderBy: [{ is_primary: "desc" }, { created_at: "asc" }],
  });

  if (pages.length === 0) return { page: null, pages: [] };

  const active =
    (requestedPageId && pages.find((p) => p.id === requestedPageId)) || pages[0];

  return { page: active, pages };
}

export async function createPageAction(input: {
  title: string;
  username: string;
  planTier?: PlanTier;
}) {
  const { dbUser } = await requireUser();

  const parsedUsername = usernameSchema.safeParse(input.username);
  if (!parsedUsername.success) {
    return { error: parsedUsername.error.issues[0]?.message || "Invalid username." };
  }

  const existingPages = await db.page.count({ where: { user_id: dbUser.id } });
  const limits = getPlanLimits(input.planTier || "free");
  if (existingPages >= limits.maxPages) {
    return {
      error: `Page limit reached (${limits.maxPages} pages on current plan).`,
    };
  }

  const taken = await db.page.findUnique({
    where: { username: parsedUsername.data },
    select: { id: true },
  });
  if (taken) {
    return { error: `The handle "${parsedUsername.data}" is already taken.` };
  }

  const cleanTitle = input.title.trim().slice(0, 100) || `@${parsedUsername.data}`;

  const page = await db.page.create({
    data: {
      user_id: dbUser.id,
      username: parsedUsername.data,
      title: cleanTitle,
      bio: "Welcome to my page.",
      description: `${cleanTitle} — built with Linkdeck.`,
      theme: "clean",
      published: false,
      widgets: {
        create: [
          {
            type: "profileHeader",
            position: 0,
            enabled: true,
            schema_version: 1,
            content: {
              name: cleanTitle,
              bio: "Welcome to my page.",
              avatarUrl: dbUser.avatar || "",
              badgeText: "",
            },
            settings: { align: "center", avatarSize: "medium" },
          },
          {
            type: "linkButton",
            position: 1,
            enabled: true,
            schema_version: 1,
            content: {
              title: "Featured Link",
              url: "https://example.com",
              description: "Explore my latest work",
            },
            settings: { showChevron: true, openInNewTab: true, highlight: false },
          },
        ],
      },
    },
  });

  return { success: true, page };
}

export async function duplicatePageAction(sourcePageId: string) {
  const { dbUser } = await requireUser();

  const source = await db.page.findFirst({
    where: { id: sourcePageId, user_id: dbUser.id },
    include: { widgets: { orderBy: { position: "asc" } } },
  });

  if (!source) {
    return { error: "Source page not found or unauthorized." };
  }

  const suffix = Math.floor(100 + Math.random() * 900);
  const candidateHandle = `${source.username.slice(0, 24)}-${suffix}`;

  const created = await db.page.create({
    data: {
      user_id: dbUser.id,
      username: candidateHandle,
      title: `${source.title || source.username} (Copy)`,
      bio: source.bio,
      description: source.description,
      theme: source.theme,
      customization: source.customization as Prisma.InputJsonValue,
      published: false,
      widgets: {
        create: source.widgets.map((w) => ({
          type: w.type,
          content: w.content as Prisma.InputJsonValue,
          settings: w.settings as Prisma.InputJsonValue,
          position: w.position,
          enabled: w.enabled,
          schema_version: w.schema_version,
        })),
      },
    },
  });

  return { success: true, page: created };
}

export async function deletePageAction(pageId: string) {
  const { dbUser } = await requireUser();

  const userPages = await db.page.findMany({
    where: { user_id: dbUser.id },
    select: { id: true, username: true, published: true },
  });

  if (userPages.length <= 1) {
    return { error: "You must keep at least one active Linkdeck page." };
  }

  const target = userPages.find((p) => p.id === pageId);
  if (!target) {
    return { error: "Page not found or unauthorized." };
  }

  await db.page.delete({ where: { id: pageId } });
  if (target.published) {
    await purgePublicPageCache(target.username);
  }

  return { success: true };
}
