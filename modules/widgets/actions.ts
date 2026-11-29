"use server";

import { requireUser } from "@/modules/auth/user";
import { db } from "@/lib/db";
import { getWidgetDefinition, validateWidgetContent, validateWidgetSettings } from "./registry";
import { purgePublicPageCache } from "@/lib/cache";
import { hashGatePasscode } from "./lifecycle";
import type { Prisma } from "@prisma/client";

async function verifyPageOwnership(pageId: string, userId: string) {
  const page = await db.page.findFirst({
    where: {
      id: pageId,
      user_id: userId,
    },
  });

  if (!page) {
    throw new Error("Unauthorized: You do not own this page.");
  }

  return page;
}

export async function createWidgetAction(pageId: string, type: string) {
  const { dbUser } = await requireUser();
  const page = await verifyPageOwnership(pageId, dbUser.id);

  const def = getWidgetDefinition(type);
  if (!def) {
    return { error: `Unknown widget type "${type}"` };
  }

  // Find current max position
  const maxPositionWidget = await db.widget.findFirst({
    where: { page_id: page.id },
    orderBy: { position: "desc" },
    select: { position: true },
  });

  const nextPosition = (maxPositionWidget?.position ?? -1) + 1;

  const newWidget = await db.widget.create({
    data: {
      page_id: page.id,
      type: def.type,
      content: def.defaultContent as Prisma.InputJsonValue,
      settings: def.defaultSettings as Prisma.InputJsonValue,
      position: nextPosition,
      enabled: true,
      schema_version: def.schemaVersion,
    },
  });

  if (page.published) {
    await purgePublicPageCache(page.username);
  }

  return { success: true, widget: newWidget };
}

export async function updateWidgetAction(
  pageId: string,
  widgetId: string,
  rawContent: unknown,
  rawSettings: unknown,
  lifecycle?: {
    scheduled_start?: string | null;
    scheduled_end?: string | null;
  }
) {
  const { dbUser } = await requireUser();
  const page = await verifyPageOwnership(pageId, dbUser.id);

  const existingWidget = await db.widget.findFirst({
    where: { id: widgetId, page_id: page.id },
  });

  if (!existingWidget) {
    return { error: "Widget not found or unauthorized." };
  }

  // Validate server-side widget-specific fields, while preserving shared lifecycle/layout settings
  const validContent = validateWidgetContent(
    existingWidget.type,
    rawContent,
    existingWidget.schema_version
  );
  const validSettings = validateWidgetSettings<Record<string, unknown>>(
    existingWidget.type,
    rawSettings
  );

  // Merge shared cross-widget settings (gating & layout width)
  const rawSettingsObj =
    rawSettings && typeof rawSettings === "object"
      ? (rawSettings as Record<string, unknown>)
      : {};
  const prevSettingsObj =
    existingWidget.settings && typeof existingWidget.settings === "object"
      ? (existingWidget.settings as Record<string, unknown>)
      : {};

  const mergedSettings: Record<string, unknown> = { ...validSettings };
  if (rawSettingsObj._width === "half" || rawSettingsObj._width === "full") {
    mergedSettings._width = rawSettingsObj._width;
  }
  if (
    rawSettingsObj._gateType === "none" ||
    rawSettingsObj._gateType === "age18" ||
    rawSettingsObj._gateType === "passcode"
  ) {
    mergedSettings._gateType = rawSettingsObj._gateType;
  }
  if (typeof rawSettingsObj._gateLabel === "string") {
    mergedSettings._gateLabel = rawSettingsObj._gateLabel.slice(0, 120);
  }
  if (typeof rawSettingsObj._gatePasscode === "string" && rawSettingsObj._gatePasscode.trim()) {
    mergedSettings._gatePasscodeHash = await hashGatePasscode(
      rawSettingsObj._gatePasscode.trim(),
      widgetId
    );
  } else if (
    mergedSettings._gateType === "passcode" &&
    typeof prevSettingsObj._gatePasscodeHash === "string"
  ) {
    mergedSettings._gatePasscodeHash = prevSettingsObj._gatePasscodeHash;
  }

  const updateData: Prisma.WidgetUpdateInput = {
    content: validContent as Prisma.InputJsonValue,
    settings: mergedSettings as Prisma.InputJsonValue,
  };

  if (lifecycle) {
    if (lifecycle.scheduled_start !== undefined) {
      updateData.scheduled_start = lifecycle.scheduled_start
        ? new Date(lifecycle.scheduled_start)
        : null;
    }
    if (lifecycle.scheduled_end !== undefined) {
      updateData.scheduled_end = lifecycle.scheduled_end
        ? new Date(lifecycle.scheduled_end)
        : null;
    }
  }

  const updated = await db.widget.update({
    where: { id: widgetId },
    data: updateData,
  });

  if (page.published) {
    await purgePublicPageCache(page.username);
  }

  return { success: true, widget: updated };
}

export async function reorderWidgetsAction(pageId: string, orderedIds: string[]) {
  const { dbUser } = await requireUser();
  const page = await verifyPageOwnership(pageId, dbUser.id);

  // Update all positions in a transaction
  await db.$transaction(
    orderedIds.map((id, index) =>
      db.widget.update({
        where: { id, page_id: page.id },
        data: { position: index },
      })
    )
  );

  if (page.published) {
    await purgePublicPageCache(page.username);
  }

  return { success: true };
}

export async function toggleWidgetAction(pageId: string, widgetId: string) {
  const { dbUser } = await requireUser();
  const page = await verifyPageOwnership(pageId, dbUser.id);

  const widget = await db.widget.findFirst({
    where: { id: widgetId, page_id: page.id },
  });

  if (!widget) {
    return { error: "Widget not found." };
  }

  const updated = await db.widget.update({
    where: { id: widgetId },
    data: { enabled: !widget.enabled },
  });

  if (page.published) {
    await purgePublicPageCache(page.username);
  }

  return { success: true, enabled: updated.enabled };
}

export async function duplicateWidgetAction(pageId: string, widgetId: string) {
  const { dbUser } = await requireUser();
  const page = await verifyPageOwnership(pageId, dbUser.id);

  const source = await db.widget.findFirst({
    where: { id: widgetId, page_id: page.id },
  });

  if (!source) {
    return { error: "Source widget not found." };
  }

  // Shift following widgets down
  await db.widget.updateMany({
    where: {
      page_id: page.id,
      position: { gt: source.position },
    },
    data: {
      position: { increment: 1 },
    },
  });

  const duplicated = await db.widget.create({
    data: {
      page_id: page.id,
      type: source.type,
      content: source.content as Prisma.InputJsonValue,
      settings: source.settings as Prisma.InputJsonValue,
      position: source.position + 1,
      enabled: source.enabled,
      schema_version: source.schema_version,
    },
  });

  if (page.published) {
    await purgePublicPageCache(page.username);
  }

  return { success: true, widget: duplicated };
}

export async function deleteWidgetAction(pageId: string, widgetId: string) {
  const { dbUser } = await requireUser();
  const page = await verifyPageOwnership(pageId, dbUser.id);

  await db.widget.delete({
    where: { id: widgetId, page_id: page.id },
  });

  if (page.published) {
    await purgePublicPageCache(page.username);
  }

  return { success: true };
}
