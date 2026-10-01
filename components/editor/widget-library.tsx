"use client";

import React, { useState } from "react";
import { getAllWidgets, WIDGET_CATEGORIES } from "@/modules/widgets/registry";
import type { WidgetCategory } from "@/modules/widgets/types";
import { Plus, Search } from "lucide-react";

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
    <div className="flex h-full flex-col bg-background border-r border-border">
      <div className="p-4 border-b border-border space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-theme-text-muted">
          Widget Library
        </h3>

        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-theme-text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search widgets..."
            className="w-full rounded-lg border border-border bg-theme-bg-subtle pl-8 pr-3 py-1.5 text-xs text-foreground placeholder:text-theme-text-muted focus:border-foreground focus:outline-none transition"
          />
        </div>

        {/* Category Pills */}
        <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition ${
              activeCategory === "all"
                ? "bg-foreground text-background"
                : "bg-theme-bg-subtle text-theme-text-muted hover:text-foreground"
            }`}
          >
            All
          </button>
          {WIDGET_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap transition ${
                activeCategory === cat.id
                  ? "bg-foreground text-background"
                  : "bg-theme-bg-subtle text-theme-text-muted hover:text-foreground"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Widget List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {filteredWidgets.length === 0 ? (
          <div className="py-8 text-center text-xs text-theme-text-muted">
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
                className="w-full text-left rounded-xl border border-border bg-background p-3 hover:border-theme-text hover:bg-theme-bg-subtle/50 transition-colors group flex items-start gap-3 disabled:opacity-50"
              >
                <div className="h-8 w-8 rounded-lg bg-theme-bg-subtle border border-border flex items-center justify-center shrink-0 group-hover:border-foreground transition-colors">
                  <Icon className="h-4 w-4 text-foreground" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-foreground truncate">
                      {widget.name}
                    </span>
                    <Plus className="h-3.5 w-3.5 text-theme-text-muted group-hover:text-foreground transition-colors" />
                  </div>
                  <p className="text-[11px] text-theme-text-muted line-clamp-2 mt-0.5 leading-snug">
                    {widget.description}
                  </p>
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
