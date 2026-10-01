"use server";

import { requireUser } from "@/modules/auth/user";
import { db } from "@/lib/db";
import { themeCustomizationSchema, type ThemeCustomizationInput } from "./schema";
import { purgePublicPageCache } from "@/lib/cache";
import type { Prisma } from "@prisma/client";

export async function updatePageThemeAction(
  pageId: string,
  input: ThemeCustomizationInput
) {
  const { dbUser } = await requireUser();

  const page = await db.page.findFirst({
    where: {
      id: pageId,
      user_id: dbUser.id,
    },
  });

  if (!page) {
    return { error: "Page not found or unauthorized." };
  }

  const validation = themeCustomizationSchema.safeParse(input);
  if (!validation.success) {
    return { error: validation.error.errors[0]?.message || "Invalid theme configuration" };
  }

  const { themeId, ...overrides } = validation.data;

  const updated = await db.page.update({
    where: { id: page.id },
    data: {
      theme: themeId,
      customization: overrides as unknown as Prisma.InputJsonValue,
    },
  });

  if (updated.published) {
    await purgePublicPageCache(updated.username);
  }

  return { success: true, theme: updated.theme };
}
