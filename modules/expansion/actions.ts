"use server";

import { requireUser } from "@/modules/auth/user";
import { db } from "@/lib/db";
import { buildObjectiveWidgets, getObjective } from "./objectives";
import { purgePublicPageCache } from "@/lib/cache";
import type { Prisma } from "@prisma/client";

export async function applyExpansionObjectiveAction(
  pageId: string,
  objectiveId: string,
  mode: "append" | "replace" = "append"
) {
  const { dbUser } = await requireUser();

  const page = await db.page.findFirst({
    where: { id: pageId, user_id: dbUser.id },
  });

  if (!page) {
    return { error: "Page not found or unauthorized." };
  }

  const objective = getObjective(objectiveId);
  if (!objective) {
    return { error: "Unknown expansion objective." };
  }

  const recommended = buildObjectiveWidgets(objectiveId);
  if (recommended.length === 0) {
    return { error: "No widgets available for this objective." };
  }

  let currentPosition = 0;
  if (mode === "replace") {
    // Keep any existing profileHeader at position 0 and replace remaining widgets
    const existingHeader = await db.widget.findFirst({
      where: { page_id: page.id, type: "profileHeader" },
    });
    await db.widget.deleteMany({
      where: {
        page_id: page.id,
        ...(existingHeader ? { id: { not: existingHeader.id } } : {}),
      },
    });
    if (existingHeader) {
      await db.widget.update({
        where: { id: existingHeader.id },
        data: { position: 0 },
      });
      currentPosition = 1;
    }
  } else {
    const maxPosWidget = await db.widget.findFirst({
      where: { page_id: page.id },
      orderBy: { position: "desc" },
      select: { position: true },
    });
    currentPosition = (maxPosWidget?.position ?? -1) + 1;
  }

  // Insert all widgets sequentially in a transaction
  const createdWidgets = await db.$transaction(
    recommended.map((w) => {
      const pos = currentPosition++;
      return db.widget.create({
        data: {
          page_id: page.id,
          type: w!.type,
          content: w!.content as Prisma.InputJsonValue,
          settings: w!.settings as Prisma.InputJsonValue,
          position: pos,
          enabled: true,
          schema_version: w!.schema_version,
        },
      });
    })
  );

  if (page.published) {
    await purgePublicPageCache(page.username);
  }

  return { success: true, mode, count: createdWidgets.length, widgets: createdWidgets };
}
