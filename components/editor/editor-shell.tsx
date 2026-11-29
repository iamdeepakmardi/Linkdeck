"use client";

import React, {
  useState,
  useEffect,
  useRef,
  useTransition,
  useCallback,
} from "react";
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
import {
  getThemeCssVariables,
  getThemeAtmosphereClasses,
  SHIPPED_THEMES,
} from "@/modules/themes/tokens";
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
  X,
} from "lucide-react";

interface EditorShellProps {
  page: {
    id: string;
    username: string;
    title: string | null;
    description: string | null;
    theme: string;
    customization?: Record<string, unknown>;
    published: boolean;
  };
  initialWidgets: WidgetInstance[];
  initialAddType?: string;
}

export function EditorShell({ page, initialWidgets, initialAddType }: EditorShellProps) {
  const [widgets, setWidgets] = useState<WidgetInstance[]>(initialWidgets);
  const [currentTheme, setCurrentTheme] = useState(page.theme || "clean");
  const [themeCustomization, setThemeCustomization] = useState<Record<string, unknown>>(
    page.customization || {}
  );
  const [selectedWidgetId, setSelectedWidgetId] = useState<string | null>(
    initialWidgets[0]?.id || null,
  );
  const [previewMode, setPreviewMode] = useState<
    "mobile" | "tablet" | "desktop"
  >("mobile");
  const [mobileTab, setMobileTab] = useState<"library" | "canvas" | "settings">(
    "canvas",
  );
  const [saveStatus, setSaveStatus] = useState<"saved" | "saving" | "error">(
    "saved",
  );
  const [isExpandModalOpen, setIsExpandModalOpen] = useState(false);
  const [isThemeDrawerOpen, setIsThemeDrawerOpen] = useState(false);
  const [lastDeletedWidget, setLastDeletedWidget] = useState<{
    widget: WidgetInstance;
    index: number;
  } | null>(null);

  const [, startTransition] = useTransition();
  const autosaveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const autoAddedRef = useRef(false);

  // Setup dnd-kit sensors
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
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
            reordered.map((w) => w.id),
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
          reordered.map((w) => w.id),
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
          reordered.map((w) => w.id),
        );
        setSaveStatus("saved");
      });
      return reordered;
    });
  };

  // Toggle Visibility
  const handleToggle = async (widgetId: string) => {
    setWidgets((prev) =>
      prev.map((w) => (w.id === widgetId ? { ...w, enabled: !w.enabled } : w)),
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

  // Debounced Autosave for Content, Settings, and Lifecycle
  const triggerAutosave = useCallback(
    (
      widgetId: string,
      content: Record<string, unknown>,
      settings: Record<string, unknown>,
      lifecycle?: {
        scheduled_start?: string | null;
        scheduled_end?: string | null;
      }
    ) => {
      if (autosaveTimeoutRef.current) {
        clearTimeout(autosaveTimeoutRef.current);
      }

      setSaveStatus("saving");

      autosaveTimeoutRef.current = setTimeout(async () => {
        try {
          const res = await updateWidgetAction(
            page.id,
            widgetId,
            content,
            settings,
            lifecycle
          );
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
    [page.id],
  );

  const handleUpdateContent = (newContent: Record<string, unknown>) => {
    if (!selectedWidget) return;
    setWidgets((prev) =>
      prev.map((w) =>
        w.id === selectedWidget.id ? { ...w, content: newContent } : w,
      ),
    );
    triggerAutosave(selectedWidget.id, newContent, selectedWidget.settings);
  };

  const handleUpdateSettings = (newSettings: Record<string, unknown>) => {
    if (!selectedWidget) return;
    setWidgets((prev) =>
      prev.map((w) =>
        w.id === selectedWidget.id ? { ...w, settings: newSettings } : w,
      ),
    );
    triggerAutosave(selectedWidget.id, selectedWidget.content, newSettings);
  };

  const handleUpdateLifecycle = (lifecycle: {
    scheduled_start?: string | null;
    scheduled_end?: string | null;
  }) => {
    if (!selectedWidget) return;
    const nextStart =
      lifecycle.scheduled_start !== undefined
        ? lifecycle.scheduled_start
        : (selectedWidget.scheduled_start as string | null | undefined);
    const nextEnd =
      lifecycle.scheduled_end !== undefined
        ? lifecycle.scheduled_end
        : (selectedWidget.scheduled_end as string | null | undefined);

    setWidgets((prev) =>
      prev.map((w) =>
        w.id === selectedWidget.id
          ? { ...w, scheduled_start: nextStart, scheduled_end: nextEnd }
          : w
      )
    );
    triggerAutosave(
      selectedWidget.id,
      selectedWidget.content,
      selectedWidget.settings,
      lifecycle
    );
  };

  useEffect(() => {
    if (initialAddType && !autoAddedRef.current && getWidgetDefinition(initialAddType)) {
      autoAddedRef.current = true;
      void createWidgetAction(page.id, initialAddType).then((res) => {
        if (res.success && res.widget) {
          const newWidget = res.widget as unknown as WidgetInstance;
          setWidgets((prev) => [...prev, newWidget]);
          setSelectedWidgetId(newWidget.id);
        }
      });
    }
  }, [initialAddType, page.id]);

  useEffect(() => {
    return () => {
      if (autosaveTimeoutRef.current) {
        clearTimeout(autosaveTimeoutRef.current);
      }
    };
  }, []);

  const activeThemeMeta = SHIPPED_THEMES[currentTheme] || SHIPPED_THEMES.clean;

  return (
    <div className="flex h-[calc(100vh-65px)] flex-col bg-[#FAF8F5] overflow-hidden">

      {/* ── Neo-Brutalist Sub-Header Toolbar ── */}
      <div className="flex h-14 items-center justify-between border-b-3 border-black bg-white px-4 shrink-0 z-20">
        {/* Mobile: Tab Pills */}
        <div className="flex lg:hidden items-center gap-1">
          {(["library", "canvas", "settings"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setMobileTab(tab)}
              className={`px-3 py-1.5 rounded-lg border-2 text-xs font-black uppercase tracking-wider transition-all duration-140 ${
                mobileTab === tab
                  ? "border-black bg-[#FFE600] text-black shadow-[2px_2px_0px_0px_#000]"
                  : "border-black/20 bg-white text-black/50 hover:border-black hover:text-black"
              }`}
            >
              {tab === "canvas" ? `Canvas (${widgets.length})` : tab}
            </button>
          ))}
        </div>

        {/* Desktop: Back + Live Link */}
        <div className="hidden lg:flex items-center gap-2.5">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-black bg-white px-3 py-1.5 text-xs font-bold text-black shadow-[2px_2px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="truncate max-w-[160px]">{page.title || page.username}</span>
          </Link>
          <a
            href={`/${page.username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-black bg-[#A6FAE2] px-3 py-1.5 text-xs font-mono font-black text-black shadow-[2px_2px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse" />
            <span>/{page.username}</span>
            <ExternalLink className="h-3 w-3 ml-0.5" />
          </a>
        </div>

        {/* Center: Theme + Expand + Viewport */}
        <div className="flex items-center gap-2">
          {/* Theme Picker */}
          <button
            type="button"
            onClick={() => setIsThemeDrawerOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-black bg-white px-3 py-1.5 text-xs font-black text-black shadow-[2px_2px_0px_0px_#000] hover:bg-[#FFE600] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140 cursor-pointer"
          >
            <span
              className="h-3 w-3 rounded-full shrink-0 border-2 border-black"
              style={{ backgroundColor: activeThemeMeta.tokens.accent }}
            />
            <span className="hidden sm:inline font-black">Theme:</span>
            <span className="font-mono text-[11px] capitalize">{activeThemeMeta.name}</span>
          </button>

          {/* Expand */}
          <button
            type="button"
            onClick={() => setIsExpandModalOpen(true)}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border-2 border-black bg-white px-3 py-1.5 text-xs font-black text-black shadow-[2px_2px_0px_0px_#000] hover:bg-[#C4B5FD] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Expand</span>
          </button>

          {/* Viewport Switcher */}
          <div className="flex items-center rounded-xl border-2 border-black bg-white p-1 shadow-[2px_2px_0px_0px_#000]">
            {([
              { mode: "mobile" as const, Icon: Smartphone, label: "Mobile (390px)" },
              { mode: "tablet" as const, Icon: Tablet, label: "Tablet (640px)" },
              { mode: "desktop" as const, Icon: Laptop, label: "Desktop (820px)" },
            ]).map(({ mode, Icon, label }) => (
              <button
                key={mode}
                type="button"
                onClick={() => setPreviewMode(mode)}
                title={label}
                aria-label={`Toggle ${mode} preview`}
                className={`p-1.5 rounded-lg transition-all duration-140 ${
                  previewMode === mode
                    ? "bg-[#FFE600] text-black border border-black shadow-[1px_1px_0px_0px_#000]"
                    : "text-black/40 hover:text-black"
                }`}
              >
                <Icon className="h-4 w-4" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Undo + Save */}
        <div className="flex items-center gap-3">
          {lastDeletedWidget && (
            <button
              type="button"
              onClick={handleUndoDelete}
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-black bg-[#FF6B8B] px-2.5 py-1 text-xs font-black text-black shadow-[2px_2px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140"
            >
              <Undo2 className="h-3.5 w-3.5" />
              <span>Undo</span>
            </button>
          )}
          <span className={`inline-flex items-center gap-1.5 rounded-full border-2 border-black px-2.5 py-1 text-[11px] font-mono font-black shadow-[2px_2px_0px_0px_#000] ${
            saveStatus === "saving"
              ? "bg-amber-100 text-amber-700"
              : saveStatus === "error"
              ? "bg-[#FF6B8B] text-black"
              : "bg-[#A6FAE2] text-black"
          }`}>
            {saveStatus === "saving" && <><Loader2 className="h-3 w-3 animate-spin" /><span>Saving…</span></>}
            {saveStatus === "saved" && <><CheckCircle2 className="h-3 w-3" /><span>Saved</span></>}
            {saveStatus === "error" && <><AlertCircle className="h-3 w-3" /><span>Error</span></>}
          </span>
        </div>
      </div>

      {/* ── 3-Pane Body ── */}
      <div className="flex flex-1 overflow-hidden">

        {/* LEFT: Widget Library */}
        <div
          className={`w-full lg:w-72 shrink-0 border-r-3 border-black bg-white ${
            mobileTab === "library" ? "block" : "hidden lg:block"
          }`}
        >
          <WidgetLibrary onAddWidget={handleAddWidget} />
        </div>

        {/* CENTER: Dark Studio Canvas */}
        <div
          className={`flex-1 overflow-y-auto flex justify-center p-6 sm:p-10 ${
            mobileTab === "canvas" ? "flex" : "hidden lg:flex"
          }`}
          style={{
            background: "#111113",
            backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        >
          {/* Device Bezel */}
          <div
            className={`w-full transition-all duration-300 flex flex-col my-auto ${
              previewMode === "mobile"
                ? "max-w-[410px]"
                : previewMode === "tablet"
                ? "max-w-[640px]"
                : "max-w-[820px]"
            }`}
            style={{
              borderRadius: previewMode === "mobile" ? "44px" : previewMode === "tablet" ? "36px" : "24px",
              border: "5px solid #2a2a2e",
              background: "#1a1a1e",
              boxShadow: "0 0 0 1px rgba(255,255,255,0.06), 0 40px 100px rgba(0,0,0,0.8), 0 8px 30px rgba(0,0,0,0.6)",
              overflow: "hidden",
            }}
          >
            {/* Device Status Bar */}
            <div
              className="px-5 py-2.5 flex items-center justify-between select-none"
              style={{ background: "#111113", borderBottom: "1px solid rgba(255,255,255,0.08)" }}
            >
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: "rgba(255,255,255,0.15)" }} />
                <span className="h-2.5 w-10 rounded-full" style={{ background: "rgba(255,255,255,0.1)" }} />
              </div>
              <div
                className="flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-mono select-all"
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.6)" }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>linkdeck.dev/{page.username}</span>
              </div>
              <button
                type="button"
                onClick={() => setIsThemeDrawerOpen(true)}
                className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold cursor-pointer transition-all"
                style={{ border: "1px solid rgba(255,255,255,0.15)", background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)" }}
              >
                {currentTheme}
              </button>
            </div>

            {/* ── THEMED CANVAS — fully isolated from editor chrome ── */}
            <div
              data-theme={currentTheme}
              data-button-style={(themeCustomization.buttonStyle as string) || "theme"}
              style={getThemeCssVariables(
                currentTheme,
                themeCustomization as Record<string, string | undefined>
              )}
              className={`p-5 sm:p-7 min-h-[600px] w-full flex-1 flex flex-col justify-between transition-colors duration-300 noise-bg ${getThemeAtmosphereClasses(currentTheme)}`}
            >
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={widgets.map((w) => w.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <div
                    className={`grid gap-4 ${
                      previewMode === "mobile" ? "grid-cols-1" : "grid-cols-2"
                    }`}
                  >
                    {widgets.length === 0 ? (
                      <div className="col-span-full rounded-2xl border border-dashed border-current/30 p-10 text-center space-y-4">
                        <div className="text-sm font-medium opacity-70">
                          Your page is empty. Add a widget from the library on the left.
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-2">
                          {["profileHeader", "linkButton", "projectCard"].map((type) => (
                            <button
                              key={type}
                              type="button"
                              onClick={() => handleAddWidget(type)}
                              className="inline-flex items-center gap-1.5 rounded-xl border border-current/40 px-3 py-1.5 text-xs font-medium hover:bg-current/10 transition-colors"
                            >
                              <Plus className="h-3 w-3" />
                              {type === "profileHeader" ? "Profile Header" : type === "linkButton" ? "Link Button" : "Project Card"}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      widgets.map((widget, index) => {
                        const def = getWidgetDefinition(widget.type);
                        const RendererComponent = def?.Renderer;
                        const isHalf =
                          previewMode !== "mobile" &&
                          widget.settings?._width === "half";
                        return (
                          <div
                            key={widget.id}
                            className={isHalf ? "col-span-1" : "col-span-full"}
                          >
                            <SortableWidgetItem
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
                          </div>
                        );
                      })
                    )}
                  </div>
                </SortableContext>
              </DndContext>
              <div className="mt-12 text-center text-[10px] font-mono select-none" style={{ opacity: 0.3 }}>
                linkdeck · {currentTheme}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Settings Panel */}
        <div
          className={`w-full lg:w-72 shrink-0 border-l-3 border-black bg-white ${
            mobileTab === "settings" ? "block" : "hidden lg:block"
          }`}
        >
          <SettingsPanel
            widget={selectedWidget}
            saveStatus={saveStatus}
            onChangeContent={handleUpdateContent}
            onChangeSettings={handleUpdateSettings}
            onChangeLifecycle={handleUpdateLifecycle}
            onToggleVisibility={() => {
              if (selectedWidget) handleToggle(selectedWidget.id);
            }}
          />
        </div>
      </div>

      {/* ── Theme Picker Modal ── */}
      {isThemeDrawerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-4xl rounded-2xl border-3 border-black bg-white shadow-[8px_8px_0px_0px_#000000] max-h-[85vh] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b-3 border-black bg-[#FFE600] shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <Palette className="h-4 w-4 shrink-0" />
                <h3 className="font-black text-sm uppercase tracking-wider text-black">Themes &amp; Design Systems</h3>
                <span className="hidden sm:block text-[11px] font-mono text-black/60 truncate">Choose from 15 crafted visual identities that script every widget</span>
              </div>
              <button
                type="button"
                onClick={() => setIsThemeDrawerOpen(false)}
                className="h-8 w-8 shrink-0 ml-3 rounded-lg border-2 border-black bg-white flex items-center justify-center shadow-[2px_2px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="overflow-y-auto flex-1 p-5">
              <ThemePicker
                pageId={page.id}
                currentTheme={currentTheme}
                initialCustomization={themeCustomization}
                onThemeSelect={(themeId, customOverrides) => {
                  setCurrentTheme(themeId);
                  if (customOverrides) {
                    setThemeCustomization(customOverrides as Record<string, unknown>);
                  }
                }}
              />
            </div>
            <div className="px-6 py-3 border-t-2 border-black bg-[#FAF8F5] shrink-0 flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold text-black/50 uppercase tracking-wider">Active:</span>
              <span className="text-[11px] font-mono font-black text-black">{activeThemeMeta.name}</span>
              <span className="text-[10px] font-mono text-black/40 truncate hidden sm:block">{activeThemeMeta.description}</span>
              <span className="ml-auto text-[10px] font-mono font-black uppercase text-emerald-600 shrink-0">Instant edge auto-sync</span>
            </div>
          </div>
        </div>
      )}

      {/* Expand Modal */}
      <ExpandModal
        pageId={page.id}
        isOpen={isExpandModalOpen}
        onClose={() => setIsExpandModalOpen(false)}
        onApplied={(newWidgets, mode) => {
          if (mode === "replace") {
            setWidgets((prev) => {
              const header = prev.find((w) => w.type === "profileHeader");
              return header ? [header, ...newWidgets] : newWidgets;
            });
          } else {
            setWidgets((prev) => [...prev, ...newWidgets]);
          }
        }}
      />
    </div>
  );
}
