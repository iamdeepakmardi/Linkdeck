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
  GripVertical,
  Trash2,
} from "lucide-react";

interface SortableWidgetItemProps {
  widget: WidgetInstance;
  isSelected: boolean;
  onSelect: () => void;
  onToggle?: () => void;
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
      className={`group relative border-2 border-black p-3.5 transition-all duration-140 ease-out cursor-pointer ${
        isSelected
          ? "bg-[#FFE600]/20 shadow-[5px_5px_0px_#000]"
          : "bg-white shadow-[3px_3px_0px_#000] hover:shadow-[4px_4px_0px_#000]"
      }`}
    >
      {/* Grip handle in the top-left of the selected widget */}
      {isSelected && (
        <div
          {...attributes}
          {...listeners}
          className="absolute -top-3 -left-3 h-6 w-6 border-2 border-black bg-[#FFE600] flex items-center justify-center text-black cursor-grab active:cursor-grabbing touch-none z-10 shadow-[1px_1px_0px_#000]"
          title="Drag to reorder"
          onClick={(e) => e.stopPropagation()}
        >
          <GripVertical className="h-3.5 w-3.5 stroke-[2.5]" />
        </div>
      )}

      <div className="flex items-center justify-between gap-3">
        {/* Drag Handle & Info */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            {...attributes}
            {...listeners}
            onClick={(e) => e.stopPropagation()}
            aria-label="Drag to reorder"
            className="cursor-grab active:cursor-grabbing p-1 text-black hover:text-neutral-600 touch-none"
          >
            <GripVertical className="h-4 w-4 stroke-[2.5]" />
          </button>

          <div className="h-8 w-8 border-2 border-black bg-[#FAF8F5] flex items-center justify-center shrink-0 shadow-[1px_1px_0px_#000]">
            <Icon className="h-4 w-4 text-black stroke-[2.5]" />
          </div>

          <div className="flex flex-col min-w-0">
            <span className="text-xs font-black uppercase text-black truncate">
              {def?.name || widget.type}
            </span>
            <span className="text-[10px] font-mono font-bold text-neutral-500 uppercase tracking-wider truncate">
              {widget.enabled ? "Visible" : "Hidden"}
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div
          className="flex items-center gap-1 opacity-90 group-hover:opacity-100 transition-opacity"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Keyboard Reordering */}
          <div className="flex items-center gap-0.5 border-r-2 border-black pr-1 mr-1">
            <button
              type="button"
              disabled={isFirst}
              onClick={onMoveUp}
              title="Move up"
              aria-label="Move widget up"
              className="p-1 text-black hover:bg-neutral-200 disabled:opacity-30 transition border border-transparent hover:border-black"
            >
              <ChevronUp className="h-3.5 w-3.5 stroke-[2.5]" />
            </button>
            <button
              type="button"
              disabled={isLast}
              onClick={onMoveDown}
              title="Move down"
              aria-label="Move widget down"
              className="p-1 text-black hover:bg-neutral-200 disabled:opacity-30 transition border border-transparent hover:border-black"
            >
              <ChevronDown className="h-3.5 w-3.5 stroke-[2.5]" />
            </button>
          </div>

          {/* Duplicate */}
          <button
            type="button"
            onClick={onDuplicate}
            title="Duplicate widget"
            aria-label="Duplicate widget"
            className="p-1.5 text-black hover:bg-[#FAF8F5] transition border border-black shadow-[1px_1px_0px_#000]"
          >
            <Copy className="h-3.5 w-3.5 stroke-[2.5]" />
          </button>

          {/* Delete */}
          <button
            type="button"
            onClick={onDelete}
            title="Delete widget"
            aria-label="Delete widget"
            className="p-1.5 text-black hover:bg-[#FF6B8B] hover:text-white transition border border-black shadow-[1px_1px_0px_#000]"
          >
            <Trash2 className="h-3.5 w-3.5 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </div>
  );
}
