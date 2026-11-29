"use client";

import React, { useState } from "react";
import { ChevronDown, Plus, Trash2 } from "lucide-react";
import type { WidgetEditorProps, WidgetRendererProps } from "../types";
import { sanitizePlainText } from "../security";
import type { FaqContent, FaqSettings } from "./faq";

export function FaqEditor({
  content,
  settings,
  onChangeContent,
  onChangeSettings,
}: WidgetEditorProps<FaqContent, FaqSettings>) {
  const addItem = () => {
    onChangeContent({
      items: [
        ...content.items,
        {
          id: Math.random().toString(36).slice(2, 9),
          question: "New Question?",
          answer: "Provide a clear, concise answer here.",
        },
      ],
    });
  };

  const removeItem = (idx: number) => {
    if (content.items.length <= 1) return;
    onChangeContent({ items: content.items.filter((_, i) => i !== idx) });
  };

  const updateItem = (idx: number, patch: Partial<(typeof content.items)[0]>) => {
    onChangeContent({
      items: content.items.map((item, i) => (i === idx ? { ...item, ...patch } : item)),
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Section Title (optional)
        </label>
        <input
          type="text"
          value={content.heading || ""}
          onChange={(e) => onChangeContent({ heading: e.target.value })}
          placeholder="Frequently Asked Questions"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
        />
      </div>

      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-theme-text-muted">
          Questions ({content.items.length})
        </span>
        <button
          type="button"
          onClick={addItem}
          className="inline-flex items-center gap-1 text-xs font-semibold text-foreground hover:underline"
        >
          <Plus className="h-3 w-3" />
          Add Q&amp;A
        </button>
      </div>

      <div className="space-y-3">
        {content.items.map((item, idx) => (
          <div key={item.id} className="rounded-lg border border-border bg-theme-bg-subtle p-3 space-y-2">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={item.question}
                onChange={(e) => updateItem(idx, { question: e.target.value })}
                placeholder="Question"
                className="flex-1 rounded border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground"
              />
              {content.items.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeItem(idx)}
                  className="text-theme-text-muted hover:text-red-500 p-1"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <textarea
              rows={2}
              value={item.answer}
              onChange={(e) => updateItem(idx, { answer: e.target.value })}
              placeholder="Answer"
              className="w-full rounded border border-border bg-background px-2.5 py-1.5 text-xs text-foreground resize-none"
            />
          </div>
        ))}
      </div>

      <label className="flex items-center gap-2 text-xs font-medium text-foreground pt-2 border-t border-border cursor-pointer">
        <input
          type="checkbox"
          checked={settings.openFirst}
          onChange={(e) => onChangeSettings({ openFirst: e.target.checked })}
        />
        <span>Expand first item by default</span>
      </label>
    </div>
  );
}

export function FaqRenderer({ content, settings }: WidgetRendererProps<FaqContent, FaqSettings>) {
  const [openId, setOpenId] = useState<string | null>(
    settings.openFirst ? content.items[0]?.id ?? null : null
  );

  return (
    <div className="w-full space-y-3">
      {content.heading && (
        <h3 className="text-xs font-mono uppercase tracking-wider text-theme-text-muted px-1">
          {sanitizePlainText(content.heading)}
        </h3>
      )}

      <div className="divide-y divide-theme-border rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg overflow-hidden">
        {content.items.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-medium text-theme-text hover:bg-theme-bg-subtle transition-colors cursor-pointer"
                aria-expanded={isOpen}
              >
                <span>{sanitizePlainText(item.question)}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-theme-text-muted transition-transform duration-140 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-4 pb-4 text-xs sm:text-sm leading-relaxed text-theme-text-muted whitespace-pre-line">
                  {sanitizePlainText(item.answer)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
