"use client";

import React, { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { WidgetInstance } from "@/modules/widgets/types";
import { getWidgetDefinition } from "@/modules/widgets/registry";
import { getScheduleStatus } from "@/modules/widgets/lifecycle";
import {
  ChevronDown,
  ChevronUp,
  Copy,
  Eye,
  EyeOff,
  GripVertical,
  Trash2,
} from "lucide-react";

interface SortableWidgetItemProps {
  widget: WidgetInstance;
  currentTheme?: string;
  isSelected: boolean;
  onSelect: () => void;
  onToggle?: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  isFirst: boolean;
  isLast: boolean;
  children?: React.ReactNode;
}

export function SortableWidgetItem({
  widget,
  currentTheme,
  isSelected,
  onSelect,
  onToggle,
  onDuplicate,
  onDelete,
  onMoveUp,
  onMoveDown,
  isFirst,
  isLast,
  children,
}: SortableWidgetItemProps) {
  const [isHovered, setIsHovered] = useState(false);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: widget.id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.35 : widget.enabled ? 1 : 0.45,
  };

  const def = getWidgetDefinition(widget.type);
  const Icon = def?.icon || GripVertical;

  // Theme-aware selection rings
  const isNeoTheme = currentTheme === "bold";
  const isTerminal = currentTheme === "terminal";
  const isCyberpunk = currentTheme === "cyberpunk";
  const isGlass = currentTheme === "glassmorphism";

  let selectionClass = "";
  if (isSelected) {
    if (isNeoTheme) {
      selectionClass = "ring-2 ring-black shadow-[3px_3px_0px_#000]";
    } else if (isTerminal) {
      selectionClass = "ring-2 ring-[#00FF41] shadow-[0_0_12px_rgba(0,255,65,0.4)]";
    } else if (isCyberpunk) {
      selectionClass = "ring-2 ring-[#00F0FF] shadow-[0_0_15px_rgba(0,240,255,0.45)]";
    } else if (isGlass) {
      selectionClass = "ring-2 ring-white/70 shadow-[0_8px_32px_rgba(255,255,255,0.2)]";
    } else {
      selectionClass = "ring-2 ring-[var(--accent,#111)] ring-offset-2 ring-offset-[var(--bg,#fff)]";
    }
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={onSelect}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative transition-all duration-140 ease-out cursor-pointer rounded-[var(--radius,12px)] ${selectionClass}`}
    >
      {/* Floating Reorder & Action Toolbar — always dark neutral, never inherits theme CSS vars */}
      <div
        className={`flex items-center justify-between px-2.5 py-1 mb-1.5 rounded-lg text-xs transition-all duration-140 ${
          isSelected || isHovered
            ? "opacity-100 translate-y-0"
            : "opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto"
        } ${
          isNeoTheme
            ? "bg-[#FFE600] text-black border-2 border-black font-mono font-black shadow-[2px_2px_0px_#000]"
            : isTerminal
            ? "bg-[#0A0E0A]/95 text-[#00FF41] border border-[#00FF41]/40 font-mono shadow-xs"
            : isCyberpunk
            ? "bg-[#0A0A0F]/95 text-[#00F0FF] border border-[#00F0FF]/40 font-mono shadow-xs"
            : isGlass
            ? "bg-black/50 backdrop-blur-md text-white border border-white/20 shadow-xs"
            : "bg-zinc-900/95 backdrop-blur-sm text-white border border-white/10 shadow-lg"
        }`}
      >
        {/* Left: Drag Handle & Widget Name */}
        <div className="flex items-center gap-1.5 min-w-0">
          <button
            type="button"
            {...attributes}
            {...listeners}
            onClick={(e) => e.stopPropagation()}
            title="Drag to reorder"
            aria-label="Drag to reorder"
            className="cursor-grab active:cursor-grabbing p-1 hover:opacity-75 touch-none shrink-0"
          >
            <GripVertical className="h-3.5 w-3.5 stroke-[2]" />
          </button>

          <Icon className="h-3.5 w-3.5 shrink-0 opacity-80" />

          <span className="font-semibold text-[11px] truncate uppercase tracking-wider">
            {def?.name || widget.type}
          </span>

          {!widget.enabled && (
            <span className="text-[9px] font-mono px-1 rounded bg-black/20 opacity-75">
              Hidden
            </span>
          )}
          {(() => {
            const sched = getScheduleStatus(widget);
            if (sched === "scheduled") {
              return (
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300">
                  Scheduled
                </span>
              );
            }
            if (sched === "expired") {
              return (
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-red-500/20 text-red-300">
                  Expired
                </span>
              );
            }
            return null;
          })()}
          {(widget.settings._gateType === "passcode" ||
            widget.settings._gateType === "age18") && (
            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-purple-500/25 text-purple-200">
              {widget.settings._gateType === "age18" ? "18+" : "Locked"}
            </span>
          )}
        </div>

        {/* Right: Quick Action Controls */}
        <div
          className="flex items-center gap-0.5 shrink-0"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Keyboard Reordering Up/Down */}
          <button
            type="button"
            disabled={isFirst}
            onClick={onMoveUp}
            title="Move up"
            aria-label="Move widget up"
            className="p-1 hover:bg-current/10 rounded disabled:opacity-20 transition-colors"
          >
            <ChevronUp className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={isLast}
            onClick={onMoveDown}
            title="Move down"
            aria-label="Move widget down"
            className="p-1 hover:bg-current/10 rounded disabled:opacity-20 transition-colors"
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </button>

          {/* Visibility Toggle */}
          {onToggle && (
            <button
              type="button"
              onClick={onToggle}
              title={widget.enabled ? "Hide widget" : "Show widget"}
              aria-label="Toggle widget visibility"
              className="p-1 hover:bg-current/10 rounded transition-colors"
            >
              {widget.enabled ? (
                <Eye className="h-3.5 w-3.5" />
              ) : (
                <EyeOff className="h-3.5 w-3.5 text-amber-500" />
              )}
            </button>
          )}

          {/* Duplicate */}
          <button
            type="button"
            onClick={onDuplicate}
            title="Duplicate widget"
            aria-label="Duplicate widget"
            className="p-1 hover:bg-current/10 rounded transition-colors"
          >
            <Copy className="h-3.5 w-3.5" />
          </button>

          {/* Delete */}
          <button
            type="button"
            onClick={onDelete}
            title="Delete widget"
            aria-label="Delete widget"
            className="p-1 hover:bg-red-500 hover:text-white rounded transition-colors"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* THE ACTUAL LIVE WIDGET */}
      <div className="w-full relative">
        {children}
      </div>
    </div>
  );
}
