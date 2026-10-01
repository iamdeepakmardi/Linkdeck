"use client";

import React, { useState } from "react";
import { getAllWidgets, WIDGET_CATEGORIES } from "@/modules/widgets/registry";
import type { WidgetCategory } from "@/modules/widgets/types";
import { Plus, Search, X } from "lucide-react";

interface WidgetLibraryProps {
  onAddWidget: (type: string) => void;
  disabled?: boolean;
}

export function WidgetLibrary({ onAddWidget, disabled }: WidgetLibraryProps) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<WidgetCategory | "all">("all");

  const allWidgets = getAllWidgets();

  const filteredWidgets = allWidgets.filter((w) => {
    const matchesSearch =
      w.name.toLowerCase().includes(search.toLowerCase()) ||
      w.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      activeCategory === "all" || w.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex h-full flex-col bg-white text-black">
      {/* Header & Search */}
      <div className="p-4 border-b-2 border-black space-y-3 bg-[#FAF8F5]">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-mono font-black uppercase tracking-wider text-black">
            Widget Library
          </h3>
          <span className="text-[10px] font-mono font-black px-2 py-0.5 rounded-full border-2 border-black bg-[#FFE600] text-black shadow-[1.5px_1.5px_0px_0px_#000]">
            {filteredWidgets.length} blocks
          </span>
        </div>

        {/* Search Input with Clear Button */}
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-theme-text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search widgets (e.g. video, form)..."
            className="w-full rounded-xl border-2 border-black bg-white pl-8 pr-8 py-1.5 text-xs text-black placeholder:text-black/40 focus:outline-none focus:ring-2 focus:ring-black transition-all duration-140"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-2.5 top-2.5 text-theme-text-muted hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-black uppercase tracking-wider transition-all duration-140 whitespace-nowrap cursor-pointer border-2 ${
              activeCategory === "all"
                ? "border-black bg-[#FFE600] text-black shadow-[2px_2px_0px_0px_#000]"
                : "border-black/20 bg-white text-black/50 hover:border-black hover:text-black"
            }`}
          >
            All
          </button>
          {WIDGET_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-black uppercase tracking-wider transition-all duration-140 whitespace-nowrap cursor-pointer border-2 ${
                activeCategory === cat.id
                  ? "border-black bg-[#FFE600] text-black shadow-[2px_2px_0px_0px_#000]"
                  : "border-black/20 bg-white text-black/50 hover:border-black hover:text-black"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Widget List in Refined Cards */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {filteredWidgets.length === 0 ? (
          <div className="py-12 text-center text-xs font-mono font-black text-black/40 border-2 border-dashed border-black/20 rounded-xl p-4">
            No widgets match &ldquo;{search}&rdquo;
          </div>
        ) : (
          filteredWidgets.map((widget) => {
            const Icon = widget.icon;
            return (
              <button
                key={widget.type}
                type="button"
                disabled={disabled}
                onClick={() => onAddWidget(widget.type)}
                className="w-full text-left rounded-xl border-2 border-black/10 bg-white p-3 hover:border-black hover:shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all duration-140 ease-out group flex items-center gap-3 disabled:opacity-50 cursor-pointer"
              >
                {/* Icon Container */}
                <div className="h-9 w-9 rounded-lg bg-[#FAF8F5] border-2 border-black/15 flex items-center justify-center shrink-0 group-hover:bg-[#FFE600] group-hover:border-black transition-colors duration-140">
                  <Icon className="h-4 w-4 stroke-[2]" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-semibold text-foreground truncate tracking-tight">
                      {widget.name}
                    </span>
                    <span className="text-[9px] font-mono text-theme-text-muted/70 uppercase">
                      {widget.category}
                    </span>
                  </div>
                  <p className="text-[11px] text-black/50 truncate mt-0.5">
                    {widget.description}
                  </p>
                </div>

                <div className="h-6 w-6 rounded-md border-2 border-black/15 bg-[#FAF8F5] flex items-center justify-center text-black/40 shrink-0 group-hover:bg-[#FFE600] group-hover:border-black group-hover:text-black transition-all duration-140">
                  <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
