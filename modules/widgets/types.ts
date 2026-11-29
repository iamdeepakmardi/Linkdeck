import React from "react";
import { type LucideIcon } from "lucide-react";
import { z } from "zod";

export type WidgetCategory =
  | "profile"
  | "links"
  | "content"
  | "media"
  | "social"
  | "layout"
  | "conversion";

export interface WidgetInstance<TContent = Record<string, unknown>, TSettings = Record<string, unknown>> {
  id: string;
  page_id: string;
  type: string;
  content: TContent;
  settings: TSettings;
  position: number;
  enabled: boolean;
  scheduled_start?: Date | string | null;
  scheduled_end?: Date | string | null;
  schema_version: number;
  created_at?: Date;
  updated_at?: Date;
}

export interface WidgetEditorProps<TContent, TSettings> {
  content: TContent;
  settings: TSettings;
  onChangeContent: (newContent: Partial<TContent>) => void;
  onChangeSettings: (newSettings: Partial<TSettings>) => void;
}

export interface WidgetRendererProps<TContent, TSettings> {
  content: TContent;
  settings: TSettings;
  isEditorPreview?: boolean;
  widgetId?: string;
  pageId?: string;
}

export interface WidgetDefinition<TContent, TSettings> {
  type: string;
  name: string;
  description: string;
  category: WidgetCategory;
  icon: LucideIcon;
  schemaVersion: number;
   
  contentSchema: z.ZodType<TContent, z.ZodTypeDef, any>;
   
  settingsSchema: z.ZodType<TSettings, z.ZodTypeDef, any>;
  defaultContent: TContent;
  defaultSettings: TSettings;
  Editor: React.ComponentType<WidgetEditorProps<TContent, TSettings>>;
  Renderer: React.ComponentType<WidgetRendererProps<TContent, TSettings>>;
  migrate?: (content: unknown, fromVersion: number) => TContent;
}
