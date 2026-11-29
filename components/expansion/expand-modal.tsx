"use client";

import React, { useState, useTransition } from "react";
import { EXPANSION_OBJECTIVES, type ExpansionObjective } from "@/modules/expansion/objectives";
import { applyExpansionObjectiveAction } from "@/modules/expansion/actions";
import { ArrowRight, Check, CheckCircle2, Loader2, Sparkles, X } from "lucide-react";
import type { WidgetInstance } from "@/modules/widgets/types";

interface ExpandModalProps {
  pageId: string;
  isOpen: boolean;
  onClose: () => void;
  onApplied: (newWidgets: WidgetInstance[], mode?: "append" | "replace") => void;
}

export function ExpandModal({
  pageId,
  isOpen,
  onClose,
  onApplied,
}: ExpandModalProps) {
  const [selectedObjective, setSelectedObjective] = useState<ExpansionObjective>(
    EXPANSION_OBJECTIVES[0]
  );
  const [mode, setMode] = useState<"append" | "replace">("append");
  const [isPending, startTransition] = useTransition();
  const [appliedCount, setAppliedCount] = useState<number | null>(null);

  if (!isOpen) return null;

  const handleApply = () => {
    startTransition(async () => {
      const res = await applyExpansionObjectiveAction(pageId, selectedObjective.id, mode);
      if (res.success && res.widgets) {
        setAppliedCount(res.count);
        onApplied(res.widgets as unknown as WidgetInstance[], mode);
        setTimeout(() => {
          setAppliedCount(null);
          onClose();
        }, 1200);
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="w-full max-w-2xl rounded-2xl border border-border bg-background shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-foreground text-background">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            <div>
              <h2 className="text-lg font-medium text-foreground font-display">
                Expand Linkdeck: Bio Mode → Open Page
              </h2>
              <p className="text-xs text-theme-text-muted mt-0.5">
                Choose an objective. Your existing links, URL, and theme remain preserved.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-theme-text-muted hover:text-foreground transition duration-140 ease-out"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Objectives Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {EXPANSION_OBJECTIVES.map((obj) => {
              const isSelected = selectedObjective.id === obj.id;
              const Icon = obj.icon;

              return (
                <button
                  key={obj.id}
                  type="button"
                  onClick={() => setSelectedObjective(obj)}
                  className={`text-left rounded-xl border p-4 transition-all duration-140 ease-out flex flex-col justify-between ${
                    isSelected
                      ? "border-foreground bg-theme-bg-subtle/80 ring-1 ring-foreground"
                      : "border-border hover:border-foreground/40"
                  }`}
                >
                  <div className="space-y-3 w-full">
                    <div className="flex items-center justify-between">
                      <div className="h-7 w-7 rounded-lg bg-background border border-border flex items-center justify-center">
                        <Icon className="h-3.5 w-3.5 text-foreground" />
                      </div>
                      <span className="text-[10px] font-mono rounded-full bg-background border border-border px-2 py-0.5 text-theme-text-muted">
                        {obj.badge}
                      </span>
                    </div>

                    <h4 className="font-medium text-xs text-foreground">
                      {obj.title}
                    </h4>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Preview of Widget Sequence to be Added */}
          <div className="rounded-xl border border-border bg-theme-bg-subtle/40 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-theme-text-muted">
                Recommended Sequence ({selectedObjective.recommendedWidgets.length} widgets)
              </span>
              <span className="text-[11px] font-mono text-theme-text-muted">
                100% editable
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {selectedObjective.recommendedWidgets.map((w, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 text-[11px] font-mono text-foreground"
                >
                  <span className="text-[10px] text-theme-text-muted">{idx + 1}.</span>
                  <span>{w.type}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border bg-theme-bg-subtle/30 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono text-theme-text-muted">Application Mode:</span>
            <div className="inline-flex rounded-lg border border-border bg-background p-0.5">
              <button
                type="button"
                onClick={() => setMode("append")}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                  mode === "append" ? "bg-foreground text-background" : "text-theme-text-muted"
                }`}
              >
                Append to Page
              </button>
              <button
                type="button"
                onClick={() => setMode("replace")}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                  mode === "replace" ? "bg-foreground text-background" : "text-theme-text-muted"
                }`}
              >
                Replace Template
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleApply}
            disabled={isPending}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-foreground py-2.5 text-xs font-medium text-background hover:opacity-90 disabled:opacity-50 transition duration-140 ease-out"
          >
            {isPending ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Applying widgets…</span>
              </>
            ) : appliedCount !== null ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                <span>Added {appliedCount} widgets</span>
              </>
            ) : (
              <span>Apply Objective & Expand</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
