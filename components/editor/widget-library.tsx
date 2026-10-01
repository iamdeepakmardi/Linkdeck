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
    <div className="flex h-full flex-col bg-background text-foreground">
      {/* Header & Search */}
      <div className="p-4 border-b border-border space-y-3 bg-muted/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground">
              Widget Library
            </h3>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border border-border bg-background text-theme-text-muted">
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
            className="w-full rounded-xl border border-border bg-background pl-8 pr-8 py-1.5 text-xs text-foreground placeholder:text-theme-text-muted/60 focus:border-foreground focus:outline-none transition-all duration-140"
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
            className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-all duration-140 whitespace-nowrap cursor-pointer ${
              activeCategory === "all"
                ? "bg-foreground text-background font-semibold shadow-xs"
                : "bg-muted/40 text-theme-text-muted hover:bg-muted hover:text-foreground"
            }`}
          >
            All
          </button>
          {WIDGET_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-all duration-140 whitespace-nowrap cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-foreground text-background font-semibold shadow-xs"
                  : "bg-muted/40 text-theme-text-muted hover:bg-muted hover:text-foreground"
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
          <div className="py-12 text-center text-xs font-mono text-theme-text-muted border border-dashed border-border rounded-xl p-4">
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
                className="w-full text-left rounded-xl border border-border/80 bg-background p-3 hover:border-foreground/40 hover:bg-muted/30 active:scale-[0.99] transition-all duration-140 ease-out group flex items-center gap-3 disabled:opacity-50 cursor-pointer shadow-xs"
              >
                {/* Icon Container */}
                <div className="h-9 w-9 rounded-lg bg-muted/60 border border-border flex items-center justify-center shrink-0 group-hover:bg-foreground group-hover:text-background transition-colors duration-140">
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
                  <p className="text-[11px] text-theme-text-muted truncate mt-0.5">
                    {widget.description}
                  </p>
                </div>

                <div className="h-6 w-6 rounded-md border border-border bg-muted/30 flex items-center justify-center text-theme-text-muted shrink-0 group-hover:bg-foreground group-hover:text-background group-hover:border-foreground transition-all duration-140">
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
