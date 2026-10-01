"use client";

import React, { useState, useEffect, useRef, useTransition, useCallback } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type { WidgetInstance } from "@/modules/widgets/types";
import { getWidgetDefinition } from "@/modules/widgets/registry";
import {
  createWidgetAction,
  deleteWidgetAction,
  duplicateWidgetAction,
  reorderWidgetsAction,
  toggleWidgetAction,
  updateWidgetAction,
} from "@/modules/widgets/actions";
import { WidgetLibrary } from "./widget-library";
import { SortableWidgetItem } from "./sortable-widget-item";
import { SettingsPanel } from "./settings-panel";
import Link from "next/link";
import { ThemePicker } from "@/components/themes/theme-picker";
import { ExpandModal } from "@/components/expansion/expand-modal";
import { getThemeCssVariables, getThemeAtmosphereClasses, SHIPPED_THEMES } from "@/modules/themes/tokens";
import {
  ArrowLeft,
  ExternalLink,
  Laptop,
  Palette,
  Smartphone,
  Tablet,
  Sparkles,
  Undo2,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Plus,
} from "lucide-react";

interface EditorShellProps {
  page: {
    id: string;
    username: string;
    title: string | null;
    description: string | null;
    theme: string;
    published: boolean;
  };
  initialWidgets: WidgetInstance[];
}

export function EditorShell({ page, initialWidgets }: EditorShellProps) {
  const [widgets, setWidgets] = useState<WidgetInstance[]>(initialWidgets);
  const [currentTheme, setCurrentTheme] = useState(page.theme || "clean");
  const [selectedWidgetId, setSelectedWidgetId] = useState<string | null>(
    initialWidgets[0]?.id || null
  );
  const [previewMode, setPreviewMode] = useState<"mobile" | "tablet" | "desktop">("mobile");
  const [mobileTab, setMobileTab] = useState<"library" | "canvas" | "settings">("canvas");
  const [saveStatus, setSaveStatus] = useState<"saved" | "saving" | "error">("saved");
  const [isExpandModalOpen, setIsExpandModalOpen] = useState(false);
  const [isThemeDrawerOpen, setIsThemeDrawerOpen] = useState(false);
  const [lastDeletedWidget, setLastDeletedWidget] = useState<{
    widget: WidgetInstance;
    index: number;
  } | null>(null);

  const [, startTransition] = useTransition();
  const autosaveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Setup dnd-kit sensors
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const selectedWidget = widgets.find((w) => w.id === selectedWidgetId) || null;

  // Add Widget
  const handleAddWidget = async (type: string) => {
    setSaveStatus("saving");
    const res = await createWidgetAction(page.id, type);
    if (res.success && res.widget) {
      const newWidget = res.widget as unknown as WidgetInstance;
      setWidgets((prev) => [...prev, newWidget]);
      setSelectedWidgetId(newWidget.id);
      setSaveStatus("saved");
      setMobileTab("canvas");
    } else {
      setSaveStatus("error");
    }
  };

  // Reorder via Drag & Drop
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setWidgets((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        const reordered = arrayMove(items, oldIndex, newIndex);

        // Optimistically update positions and trigger Server Action
        startTransition(async () => {
          setSaveStatus("saving");
          await reorderWidgetsAction(
            page.id,
            reordered.map((w) => w.id)
          );
          setSaveStatus("saved");
        });

        return reordered;
      });
    }
  };

  // Move Up (Keyboard Accessible)
  const handleMoveUp = (index: number) => {
    if (index <= 0) return;
    setWidgets((items) => {
      const reordered = arrayMove(items, index, index - 1);
      startTransition(async () => {
        setSaveStatus("saving");
        await reorderWidgetsAction(
          page.id,
          reordered.map((w) => w.id)
        );
        setSaveStatus("saved");
      });
      return reordered;
    });
  };

  // Move Down (Keyboard Accessible)
  const handleMoveDown = (index: number) => {
    if (index >= widgets.length - 1) return;
    setWidgets((items) => {
      const reordered = arrayMove(items, index, index + 1);
      startTransition(async () => {
        setSaveStatus("saving");
        await reorderWidgetsAction(
          page.id,
          reordered.map((w) => w.id)
        );
        setSaveStatus("saved");
      });
      return reordered;
    });
  };

  // Toggle Visibility
  const handleToggle = async (widgetId: string) => {
    setWidgets((prev) =>
      prev.map((w) => (w.id === widgetId ? { ...w, enabled: !w.enabled } : w))
    );
    await toggleWidgetAction(page.id, widgetId);
  };

  // Duplicate Widget
  const handleDuplicate = async (widgetId: string) => {
    setSaveStatus("saving");
    const res = await duplicateWidgetAction(page.id, widgetId);
    if (res.success && res.widget) {
      const duplicated = res.widget as unknown as WidgetInstance;
      const targetIdx = widgets.findIndex((w) => w.id === widgetId);
      const nextList = [...widgets];
      nextList.splice(targetIdx + 1, 0, duplicated);
      setWidgets(nextList);
      setSelectedWidgetId(duplicated.id);
      setSaveStatus("saved");
    } else {
      setSaveStatus("error");
    }
  };

  // Delete Widget with Undo capability
  const handleDelete = async (widgetId: string) => {
    const idx = widgets.findIndex((w) => w.id === widgetId);
    const target = widgets[idx];
    if (!target) return;

    setLastDeletedWidget({ widget: target, index: idx });
    setWidgets((prev) => prev.filter((w) => w.id !== widgetId));
    if (selectedWidgetId === widgetId) {
      setSelectedWidgetId(null);
    }

    await deleteWidgetAction(page.id, widgetId);
  };

  // Undo Delete
  const handleUndoDelete = async () => {
    if (!lastDeletedWidget) return;
    const { widget } = lastDeletedWidget;
    setLastDeletedWidget(null);
    await handleAddWidget(widget.type);
  };

  // Debounced Autosave for Content and Settings
  const triggerAutosave = useCallback(
    (widgetId: string, content: Record<string, unknown>, settings: Record<string, unknown>) => {
      if (autosaveTimeoutRef.current) {
        clearTimeout(autosaveTimeoutRef.current);
      }

      setSaveStatus("saving");

      autosaveTimeoutRef.current = setTimeout(async () => {
        try {
          const res = await updateWidgetAction(page.id, widgetId, content, settings);
          if (res.success) {
            setSaveStatus("saved");
          } else {
            setSaveStatus("error");
          }
        } catch {
          setSaveStatus("error");
        }
      }, 500);
    },
    [page.id]
  );

  const handleUpdateContent = (newContent: Record<string, unknown>) => {
    if (!selectedWidget) return;
    setWidgets((prev) =>
      prev.map((w) =>
        w.id === selectedWidget.id ? { ...w, content: newContent } : w
      )
    );
    triggerAutosave(selectedWidget.id, newContent, selectedWidget.settings);
  };

  const handleUpdateSettings = (newSettings: Record<string, unknown>) => {
    if (!selectedWidget) return;
    setWidgets((prev) =>
      prev.map((w) =>
        w.id === selectedWidget.id ? { ...w, settings: newSettings } : w
      )
    );
    triggerAutosave(selectedWidget.id, selectedWidget.content, newSettings);
  };

  useEffect(() => {
    return () => {
      if (autosaveTimeoutRef.current) {
        clearTimeout(autosaveTimeoutRef.current);
      }
    };
  }, []);

  const activeThemeMeta = SHIPPED_THEMES[currentTheme] || SHIPPED_THEMES.clean;

  return (
    <div className="flex h-[calc(100vh-65px)] flex-col bg-background overflow-hidden selection:bg-foreground selection:text-background">
      {/* Sleek Sub-Header Toolbar */}
      <div className="flex h-14 items-center justify-between border-b border-border bg-background/95 backdrop-blur-md px-4 shrink-0 z-20">
        {/* Mobile Tab Selectors */}
        <div className="flex lg:hidden items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMobileTab("library")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-140 ${
              mobileTab === "library"
                ? "bg-foreground text-background shadow-xs"
                : "bg-muted/50 text-foreground hover:bg-muted"
            }`}
          >
            Library
          </button>
          <button
            type="button"
            onClick={() => setMobileTab("canvas")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-140 ${
              mobileTab === "canvas"
                ? "bg-foreground text-background shadow-xs"
                : "bg-muted/50 text-foreground hover:bg-muted"
            }`}
          >
            Canvas ({widgets.length})
          </button>
          <button
            type="button"
            onClick={() => setMobileTab("settings")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-140 ${
              mobileTab === "settings"
                ? "bg-foreground text-background shadow-xs"
                : "bg-muted/50 text-foreground hover:bg-muted"
            }`}
          >
            Settings
          </button>
        </div>

        {/* Desktop Title & Live Link */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted transition-all duration-140"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="truncate max-w-[160px] font-semibold">{page.title || page.username}</span>
          </Link>

          <a
            href={`/${page.username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-muted/40 hover:bg-muted px-3 py-1.5 text-xs font-mono font-medium text-foreground transition-all duration-140"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>/{page.username}</span>
            <ExternalLink className="h-3 w-3 opacity-60 ml-0.5" />
          </a>
        </div>

        {/* Center: Device Preview Toggle & Expansion / Theme Buttons */}
        <div className="flex items-center gap-2">
          {/* Quick Theme Selector Button with Swatch */}
          <button
            type="button"
            onClick={() => setIsThemeDrawerOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-background hover:bg-muted/60 px-3 py-1.5 text-xs font-medium text-foreground transition-all duration-140 cursor-pointer shadow-xs"
          >
            <span
              className="h-2.5 w-2.5 rounded-full shrink-0 border border-black/20"
              style={{ backgroundColor: activeThemeMeta.tokens.accent }}
            />
            <span className="hidden sm:inline font-semibold">Theme:</span>
            <span className="font-mono text-[11px] capitalize">{activeThemeMeta.name}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsExpandModalOpen(true)}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-border bg-background hover:bg-muted/60 px-3 py-1.5 text-xs font-medium text-foreground transition-all duration-140 cursor-pointer shadow-xs"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            <span>Expand</span>
          </button>

          {/* Viewport Width Switcher */}
          <div className="flex items-center rounded-xl border border-border bg-muted/30 p-1">
            <button
              type="button"
              onClick={() => setPreviewMode("mobile")}
              title="Mobile View (390px)"
              aria-label="Toggle mobile preview"
              className={`p-1.5 rounded-lg transition-all duration-140 ${
                previewMode === "mobile"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-theme-text-muted hover:text-foreground"
              }`}
            >
              <Smartphone className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode("tablet")}
              title="Tablet View (640px)"
              aria-label="Toggle tablet preview"
              className={`p-1.5 rounded-lg transition-all duration-140 ${
                previewMode === "tablet"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-theme-text-muted hover:text-foreground"
              }`}
            >
              <Tablet className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode("desktop")}
              title="Desktop View (820px)"
              aria-label="Toggle desktop preview"
              className={`p-1.5 rounded-lg transition-all duration-140 ${
                previewMode === "desktop"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-theme-text-muted hover:text-foreground"
              }`}
            >
              <Laptop className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Right Status Indicator */}
        <div className="flex items-center gap-3">
          {lastDeletedWidget && (
            <button
              type="button"
              onClick={handleUndoDelete}
              className="inline-flex items-center gap-1 text-xs font-medium text-foreground hover:underline"
            >
              <Undo2 className="h-3.5 w-3.5" />
              <span>Undo Delete</span>
            </button>
          )}

          <div className="text-right">
            <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-mono border border-border bg-muted/30">
              {saveStatus === "saving" && (
                <>
                  <Loader2 className="h-3 w-3 animate-spin text-amber-500" />
                  <span>Saving…</span>
                </>
              )}
              {saveStatus === "saved" && (
                <>
                  <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                  <span>Saved</span>
                </>
              )}
              {saveStatus === "error" && (
                <>
                  <AlertCircle className="h-3 w-3 text-red-500" />
                  <span>Error</span>
                </>
              )}
            </span>
          </div>
        </div>
      </div>

      {/* 3-Pane Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Pane: Widget Library */}
        <div
          className={`w-full lg:w-80 shrink-0 border-r border-border bg-background ${
            mobileTab === "library" ? "block" : "hidden lg:block"
          }`}
        >
          <WidgetLibrary onAddWidget={handleAddWidget} />
        </div>

        {/* Center Pane: WYSIWYG Page Canvas */}
        <div
          className={`flex-1 overflow-y-auto p-4 sm:p-8 flex justify-center bg-muted/20 neo-grid transition-colors duration-140 ${
            mobileTab === "canvas" ? "flex" : "hidden lg:flex"
          }`}
        >
          {/* Universal Titanium Device Bezel Mockup */}
          <div
            className={`w-full transition-all duration-140 flex flex-col my-auto ${
              previewMode === "mobile"
                ? "max-w-[410px] rounded-[44px] border-[5px] border-zinc-800/90 bg-zinc-950 shadow-2xl overflow-hidden"
                : previewMode === "tablet"
                ? "max-w-[640px] rounded-[36px] border-[5px] border-zinc-800/90 bg-zinc-950 shadow-2xl overflow-hidden"
                : "max-w-[820px] rounded-3xl border-[4px] border-zinc-800/90 bg-zinc-950 shadow-2xl overflow-hidden"
            }`}
          >
            {/* Top Device Bezel Status Bar */}
            <div className="bg-zinc-900/90 border-b border-white/10 px-5 py-2.5 flex items-center justify-between select-none text-zinc-300">
              {/* Dynamic Island Speaker / Punchhole */}
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-10 rounded-full bg-zinc-800" />
              </div>

              {/* Minimal Centered URL Slug */}
              <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-black/40 border border-white/10 text-[11px] font-mono text-zinc-300 select-all">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>linkdeck.dev/{page.username}</span>
              </div>

              {/* Quick Theme Badge */}
              <button
                type="button"
                onClick={() => setIsThemeDrawerOpen(true)}
                className="px-2 py-0.5 rounded-md border border-white/15 bg-white/10 text-white text-[10px] font-mono font-medium hover:bg-white/20 transition-all cursor-pointer"
                title="Click to change theme"
              >
                {currentTheme}
              </button>
            </div>

            {/* Live Screen Canvas with Selected Theme's Exact Colors & Atmosphere */}
            <div
              data-theme={currentTheme}
              style={getThemeCssVariables(currentTheme)}
              className={`p-6 sm:p-8 min-h-[560px] w-full flex-1 flex flex-col justify-between transition-colors duration-140 noise-bg ${getThemeAtmosphereClasses(
                currentTheme
              )}`}
            >
              {/* Dnd Sortable Container */}
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={widgets.map((w) => w.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <div className="space-y-4">
                    {widgets.length === 0 ? (
                      <div className="rounded-2xl border border-dashed border-current/30 p-10 text-center space-y-4">
                        <div className="text-sm font-medium opacity-80">
                          Your page is empty. Choose a starter block or pick from the library on the left:
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleAddWidget("profileHeader")}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-current/40 px-3 py-1.5 text-xs font-medium hover:bg-current/10 transition-colors"
                          >
                            <Plus className="h-3 w-3" />
                            Profile Header
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAddWidget("linkButton")}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-current/40 px-3 py-1.5 text-xs font-medium hover:bg-current/10 transition-colors"
                          >
                            <Plus className="h-3 w-3" />
                            Link Button
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAddWidget("projectCard")}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-current/40 px-3 py-1.5 text-xs font-medium hover:bg-current/10 transition-colors"
                          >
                            <Plus className="h-3 w-3" />
                            Project Card
                          </button>
                        </div>
                      </div>
                    ) : (
                      widgets.map((widget, index) => {
                        const def = getWidgetDefinition(widget.type);
                        const RendererComponent = def?.Renderer;

                        return (
                          <SortableWidgetItem
                            key={widget.id}
                            widget={widget}
                            currentTheme={currentTheme}
                            isSelected={selectedWidgetId === widget.id}
                            onSelect={() => {
                              setSelectedWidgetId(widget.id);
                              setMobileTab("settings");
                            }}
                            onToggle={() => handleToggle(widget.id)}
                            onDuplicate={() => handleDuplicate(widget.id)}
                            onDelete={() => handleDelete(widget.id)}
                            onMoveUp={() => handleMoveUp(index)}
                            onMoveDown={() => handleMoveDown(index)}
                            isFirst={index === 0}
                            isLast={index === widgets.length - 1}
                          >
                            {/* Live Theme-Native Widget Rendered Directly */}
                            {RendererComponent && (
                              <RendererComponent
                                content={widget.content}
                                settings={widget.settings}
                                isEditorPreview
                                widgetId={widget.id}
                                pageId={page.id}
                              />
                            )}
                          </SortableWidgetItem>
                        );
                      })
                    )}
                  </div>
                </SortableContext>
              </DndContext>

              {/* Minimal Brand Slug in Phone Preview */}
              <div className="mt-12 text-center opacity-40 text-[10px] font-mono select-none">
                linkdeck · {currentTheme}
              </div>
            </div>
          </div>
        </div>

        {/* Right Pane: Contextual Settings Panel */}
        <div
          className={`w-full lg:w-80 shrink-0 border-l border-border bg-background ${
            mobileTab === "settings" ? "block" : "hidden lg:block"
          }`}
        >
          <SettingsPanel
            widget={selectedWidget}
            saveStatus={saveStatus}
            onChangeContent={handleUpdateContent}
            onChangeSettings={handleUpdateSettings}
            onToggleVisibility={() => {
              if (selectedWidget) {
                handleToggle(selectedWidget.id);
              }
            }}
          />
        </div>
      </div>

      {/* Theme Drawer / Modal */}
      {isThemeDrawerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md">
          <div className="w-full max-w-4xl rounded-2xl border border-border bg-background p-6 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-sm text-foreground">Select Page Theme</h3>
              <button
                type="button"
                onClick={() => setIsThemeDrawerOpen(false)}
                className="text-theme-text-muted hover:text-foreground text-xs px-2.5 py-1 rounded-md hover:bg-muted transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
            <ThemePicker
              pageId={page.id}
              currentTheme={currentTheme}
              onThemeSelect={(themeId) => {
                setCurrentTheme(themeId);
                setIsThemeDrawerOpen(false);
              }}
            />
          </div>
        </div>
      )}

      {/* Expand Modal */}
      <ExpandModal
        pageId={page.id}
        isOpen={isExpandModalOpen}
        onClose={() => setIsExpandModalOpen(false)}
        onApplied={(newWidgets) => {
          setWidgets((prev) => [...prev, ...newWidgets]);
        }}
      />
    </div>
  );
}
