"use client";

import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { WidgetInstance } from "@/modules/widgets/types";
import { getWidgetDefinition } from "@/modules/widgets/registry";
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
  isSelected: boolean;
  onSelect: () => void;
  onToggle: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  isFirst: boolean;
  isLast: boolean;
}

export function SortableWidgetItem({
  widget,
  isSelected,
  onSelect,
  onToggle,
  onDuplicate,
  onDelete,
  onMoveUp,
  onMoveDown,
  isFirst,
  isLast,
}: SortableWidgetItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: widget.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : widget.enabled ? 1 : 0.55,
  };

  const def = getWidgetDefinition(widget.type);
  const Icon = def?.icon || GripVertical;

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={onSelect}
      className={`group relative rounded-xl border p-3.5 transition-all cursor-pointer ${
        isSelected
          ? "border-foreground bg-theme-bg-subtle/80 ring-1 ring-foreground"
          : "border-border bg-background hover:border-theme-text/60"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        {/* Drag Handle & Info */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            {...attributes}
            {...listeners}
            onClick={(e) => e.stopPropagation()}
            aria-label="Drag to reorder"
            className="cursor-grab active:cursor-grabbing p-1 text-theme-text-muted hover:text-foreground touch-none"
          >
            <GripVertical className="h-4 w-4" />
          </button>

          <div className="h-7 w-7 rounded-md bg-theme-bg-subtle border border-border flex items-center justify-center shrink-0">
            <Icon className="h-3.5 w-3.5 text-foreground" />
          </div>

          <div className="flex flex-col min-w-0">
            <span className="text-xs font-semibold text-foreground truncate">
              {def?.name || widget.type}
            </span>
            <span className="text-[11px] text-theme-text-muted truncate">
              {widget.enabled ? "Visible" : "Hidden"}
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div
          className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Keyboard Reordering */}
          <div className="flex items-center gap-0.5 border-r border-border pr-1 mr-1">
            <button
              type="button"
              disabled={isFirst}
              onClick={onMoveUp}
              title="Move up"
              aria-label="Move widget up"
              className="p-1 text-theme-text-muted hover:text-foreground disabled:opacity-30 transition"
            >
              <ChevronUp className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              disabled={isLast}
              onClick={onMoveDown}
              title="Move down"
              aria-label="Move widget down"
              className="p-1 text-theme-text-muted hover:text-foreground disabled:opacity-30 transition"
            >
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Visibility Toggle */}
          <button
            type="button"
            onClick={onToggle}
            title={widget.enabled ? "Hide widget" : "Show widget"}
            aria-label={widget.enabled ? "Hide widget" : "Show widget"}
            className="p-1.5 text-theme-text-muted hover:text-foreground transition rounded hover:bg-theme-bg-subtle"
          >
            {widget.enabled ? (
              <Eye className="h-3.5 w-3.5" />
            ) : (
              <EyeOff className="h-3.5 w-3.5 text-amber-500" />
            )}
          </button>

          {/* Duplicate */}
          <button
            type="button"
            onClick={onDuplicate}
            title="Duplicate widget"
            aria-label="Duplicate widget"
            className="p-1.5 text-theme-text-muted hover:text-foreground transition rounded hover:bg-theme-bg-subtle"
          >
            <Copy className="h-3.5 w-3.5" />
          </button>

          {/* Delete */}
          <button
            type="button"
            onClick={onDelete}
            title="Delete widget"
            aria-label="Delete widget"
            className="p-1.5 text-theme-text-muted hover:text-red-500 transition rounded hover:bg-theme-bg-subtle"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
