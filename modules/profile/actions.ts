"use server";

import { requireUser } from "@/modules/auth/user";
import { db } from "@/lib/db";
import { profileSettingsSchema } from "./schema";
import { purgePublicPageCache } from "@/lib/cache";
import type { Prisma } from "@prisma/client";

export type ProfileActionResult = {
  error?: string;
  success?: boolean;
  message?: string;
  page?: {
    id: string;
    username: string;
    published: boolean;
  };
};

export async function updateProfileSettingsAction(
  _prevState: ProfileActionResult | null,
  formData: FormData
): Promise<ProfileActionResult> {
  const { dbUser } = await requireUser();

  const rawData = {
    name: formData.get("name"),
    avatar: formData.get("avatar") || "",
    bio: formData.get("bio") || "",
    username: formData.get("username"),
    title: formData.get("title") || "",
    seoDescription: formData.get("seoDescription") || "",
    theme: formData.get("theme") || "clean",
  };
  const requestedPageId = formData.get("pageId") as string | null;
  const hideBranding = formData.get("hideBranding") === "true";

  const validation = profileSettingsSchema.safeParse(rawData);
  if (!validation.success) {
    return {
      error: validation.error.errors[0]?.message || "Validation failed",
    };
  }

  const { name, avatar, bio, username, title, seoDescription, theme } =
    validation.data;

  // Retrieve user's current page (matching pageId when provided)
  const page = await db.page.findFirst({
    where: {
      user_id: dbUser.id,
      ...(requestedPageId ? { id: requestedPageId } : {}),
    },
  });

  if (!page) {
    return { error: "Page not found for this user." };
  }

  // Check username uniqueness if changed
  if (username !== page.username) {
    const existing = await db.page.findUnique({
      where: { username },
    });

    if (existing && existing.id !== page.id) {
      return {
        error: `The username "${username}" is already taken by another creator.`,
      };
    }
  }

  const oldUsername = page.username;

  // Update User and Page in Postgres transaction
  const updatedPage = await db.$transaction(async (tx) => {
    await tx.user.update({
      where: { id: dbUser.id },
      data: {
        name,
        avatar: avatar || null,
      },
    });

    const headerWidget = await tx.widget.findFirst({
      where: { page_id: page.id, type: "profileHeader" },
    });
    if (headerWidget) {
      const content = (headerWidget.content as Record<string, unknown>) || {};
      await tx.widget.update({
        where: { id: headerWidget.id },
        data: {
          content: {
            ...content,
            name: name || content.name,
            avatarUrl: avatar || content.avatarUrl,
            ...(bio !== undefined ? { bio } : {}),
          } as unknown as Prisma.InputJsonValue,
        },
      });
    }

    return await tx.page.update({
      where: { id: page.id },
      data: {
        username,
        title: title || `${name}'s Linkdeck`,
        bio: bio || null,
        description: seoDescription || null,
        theme,
        hide_branding: hideBranding,
      },
    });
  });

  // Purge edge cache for both old and new username routes
  await purgePublicPageCache(oldUsername);
  if (oldUsername !== username) {
    await purgePublicPageCache(username);
  }

  return {
    success: true,
    message: "Profile and page settings updated successfully!",
    page: {
      id: updatedPage.id,
      username: updatedPage.username,
      published: updatedPage.published,
    },
  };
}

export async function togglePublishAction(
  pageId: string
): Promise<{ error?: string; published?: boolean; username?: string }> {
  const { dbUser } = await requireUser();

  // Strict ownership check
  const page = await db.page.findFirst({
    where: {
      id: pageId,
      user_id: dbUser.id,
    },
  });

  if (!page) {
    return { error: "Page not found or unauthorized." };
  }

  const newPublishedState = !page.published;

  const updated = await db.page.update({
    where: { id: page.id },
    data: {
      published: newPublishedState,
      published_at: newPublishedState ? new Date() : null,
    },
  });

  // Purge Cloudflare edge cache for this specific username
  await purgePublicPageCache(updated.username);

  return {
    published: updated.published,
    username: updated.username,
  };
}
