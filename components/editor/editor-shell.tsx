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
import { getThemeCssVariables } from "@/modules/themes/tokens";
import {
  ArrowLeft,
  ExternalLink,
  Laptop,
  Palette,
  Smartphone,
  Sparkles,
  Undo2,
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
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("mobile");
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

  return (
    <div className="flex h-[calc(100vh-65px)] flex-col bg-[#FAF8F5] overflow-hidden">
      {/* Editor Sub-Header Toolbar */}
      <div className="flex h-14 items-center justify-between border-b-2 border-black bg-white px-4 shrink-0">
        {/* Mobile Tab Selectors */}
        <div className="flex lg:hidden items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMobileTab("library")}
            className={`border-2 border-black px-2.5 py-1 text-xs font-black uppercase tracking-wider transition-all duration-140 ${
              mobileTab === "library"
                ? "bg-[#FFE600] text-black shadow-[2px_2px_0px_#000]"
                : "bg-white text-black hover:bg-[#FAF8F5]"
            }`}
          >
            Library
          </button>
          <button
            type="button"
            onClick={() => setMobileTab("canvas")}
            className={`border-2 border-black px-2.5 py-1 text-xs font-black uppercase tracking-wider transition-all duration-140 ${
              mobileTab === "canvas"
                ? "bg-[#FFE600] text-black shadow-[2px_2px_0px_#000]"
                : "bg-white text-black hover:bg-[#FAF8F5]"
            }`}
          >
            Canvas ({widgets.length})
          </button>
          <button
            type="button"
            onClick={() => setMobileTab("settings")}
            className={`border-2 border-black px-2.5 py-1 text-xs font-black uppercase tracking-wider transition-all duration-140 ${
              mobileTab === "settings"
                ? "bg-[#FFE600] text-black shadow-[2px_2px_0px_#000]"
                : "bg-white text-black hover:bg-[#FAF8F5]"
            }`}
          >
            Settings
          </button>
        </div>

        {/* Desktop Title & Live Link */}
        <div className="hidden lg:flex items-center gap-2.5">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 border-2 border-black bg-white px-3 py-1.5 text-xs font-black uppercase tracking-wide text-black shadow-[2px_2px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140"
          >
            <ArrowLeft className="h-3.5 w-3.5 stroke-[2.5]" />
            <span>{page.title || page.username}</span>
          </Link>
          <a
            href={`/${page.username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border-2 border-black bg-[#A6FAE2] px-3 py-1.5 text-xs font-mono font-bold text-black shadow-[2px_2px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140"
          >
            <ExternalLink className="h-3 w-3 stroke-[2.5]" />
            <span>/{page.username}</span>
          </a>
        </div>

        {/* Center: Device Preview Toggle & Expansion / Theme Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsExpandModalOpen(true)}
            className="hidden sm:inline-flex items-center gap-1.5 border-2 border-black bg-[#FFE600] px-3.5 py-1.5 text-xs font-black uppercase tracking-wider text-black shadow-[2px_2px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140"
          >
            <Sparkles className="h-3.5 w-3.5 stroke-[2.5]" />
            <span>Expand Page</span>
          </button>

          <button
            type="button"
            onClick={() => setIsThemeDrawerOpen(!isThemeDrawerOpen)}
            className={`inline-flex items-center gap-1.5 border-2 border-black px-3.5 py-1.5 text-xs font-black uppercase tracking-wider text-black shadow-[2px_2px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140 ${
              isThemeDrawerOpen
                ? "bg-[#7DD3FC]"
                : "bg-white"
            }`}
          >
            <Palette className="h-3.5 w-3.5 stroke-[2.5]" />
            <span>Theme</span>
          </button>

          <div className="flex items-center border-2 border-black bg-[#FAF8F5] p-0.5 shadow-[2px_2px_0px_#000]">
            <button
              type="button"
              onClick={() => setPreviewMode("mobile")}
              title="Mobile preview"
              aria-label="Toggle mobile preview"
              className={`p-1.5 transition ${
                previewMode === "mobile"
                  ? "bg-black text-white"
                  : "text-black hover:bg-neutral-200"
              }`}
            >
              <Smartphone className="h-4 w-4 stroke-[2.5]" />
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode("desktop")}
              title="Desktop preview"
              aria-label="Toggle desktop preview"
              className={`p-1.5 transition ${
                previewMode === "desktop"
                  ? "bg-black text-white"
                  : "text-black hover:bg-neutral-200"
              }`}
            >
              <Laptop className="h-4 w-4 stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* Right Status */}
        <div className="flex items-center gap-3">
          {lastDeletedWidget && (
            <button
              type="button"
              onClick={handleUndoDelete}
              className="inline-flex items-center gap-1 text-xs font-black uppercase text-black hover:underline"
            >
              <Undo2 className="h-3.5 w-3.5 stroke-[2.5]" />
              <span>Undo</span>
            </button>
          )}

          <div className="text-right">
            <span className="border border-black bg-white px-2.5 py-1 text-[10px] font-mono font-black uppercase text-black shadow-[1px_1px_0px_#000]">
              {saveStatus === "saving" && "Saving…"}
              {saveStatus === "saved" && "Saved"}
              {saveStatus === "error" && "Error"}
            </span>
          </div>
        </div>
      </div>

      {/* 3-Pane Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Pane: Widget Library */}
        <div
          className={`w-full lg:w-72 shrink-0 border-r-2 border-black bg-white ${
            mobileTab === "library" ? "block" : "hidden lg:block"
          }`}
        >
          <WidgetLibrary onAddWidget={handleAddWidget} />
        </div>

        {/* Center Pane: WYSIWYG Page Canvas */}
        <div
          style={getThemeCssVariables(currentTheme)}
          className={`flex-1 overflow-y-auto p-4 sm:p-8 flex justify-center bg-[#FAF8F5] transition-colors duration-140 ${
            mobileTab === "canvas" ? "flex" : "hidden lg:flex"
          }`}
        >
          <div
            className={`w-full transition-all duration-140 ${
              previewMode === "mobile"
                ? "max-w-[420px] rounded-[36px] border-4 border-black bg-white shadow-[8px_8px_0px_#000] p-6 my-auto"
                : "max-w-[640px] rounded-2xl border-4 border-black bg-white shadow-[8px_8px_0px_#000] p-6 my-auto"
            }`}
          >
            {/* Device Frame URL bar strip */}
            <div className="mb-5 flex items-center justify-center">
              <div className="flex items-center gap-2 px-3.5 py-1 border-2 border-black bg-[#FAF8F5] shadow-[2px_2px_0px_#000]">
                <span className="h-2 w-2 rounded-full border border-black bg-[#A6FAE2]" />
                <span className="text-[11px] font-mono font-bold text-black select-all">
                  linkdeck.dev/{page.username}
                </span>
              </div>
            </div>

            <div className="mb-4 text-center">
              <span className="border border-black bg-black text-white px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider">
                Preview ({widgets.length} widgets · Theme: {currentTheme})
              </span>
            </div>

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
                <div className="space-y-3">
                  {widgets.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-border p-8 text-center text-xs text-theme-text-muted">
                      Your canvas is empty. Choose a widget from the library to get started.
                    </div>
                  ) : (
                    widgets.map((widget, index) => {
                      const def = getWidgetDefinition(widget.type);
                      const RendererComponent = def?.Renderer;

                      return (
                        <div key={widget.id} className="space-y-1.5">
                          <SortableWidgetItem
                            widget={widget}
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
                          />

                          {/* Live Render Preview below item */}
                          {widget.enabled && RendererComponent && (
                            <div className="px-1 py-1">
                              <RendererComponent
                                content={widget.content}
                                settings={widget.settings}
                                isEditorPreview
                                widgetId={widget.id}
                                pageId={page.id}
                              />
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </SortableContext>
            </DndContext>
          </div>
        </div>

        {/* Right Pane: Contextual Settings Panel */}
        <div
          className={`w-full lg:w-80 shrink-0 ${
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
          <div className="w-full max-w-4xl rounded-2xl border border-border bg-background p-6 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-sm text-foreground">Select Page Theme</h3>
              <button
                type="button"
                onClick={() => setIsThemeDrawerOpen(false)}
                className="text-theme-text-muted hover:text-foreground text-xs"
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
