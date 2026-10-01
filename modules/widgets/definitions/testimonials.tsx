import React from "react";
import { z } from "zod";
import { MessageSquareQuote, Plus, Trash2, Quote } from "lucide-react";
import type { WidgetDefinition, WidgetEditorProps, WidgetRendererProps } from "../types";
import { sanitizePlainText, sanitizeUrl } from "../security";

const testimonialItemSchema = z.object({
  id: z.string(),
  quote: z.string().trim().min(1).max(500),
  author: z.string().trim().min(1).max(80),
  role: z.string().trim().max(100).optional(),
  avatarUrl: z.string().trim().optional(),
});

export const testimonialsContentSchema = z.object({
  heading: z.string().trim().max(80).optional(),
  items: z.array(testimonialItemSchema).min(1),
});

export const testimonialsSettingsSchema = z.object({
  showAvatars: z.boolean().default(true),
  style: z.enum(["cards", "editorial"]).default("cards"),
});

export type TestimonialsContent = z.infer<typeof testimonialsContentSchema>;
export type TestimonialsSettings = z.infer<typeof testimonialsSettingsSchema>;

function TestimonialsEditor({
  content,
  settings,
  onChangeContent,
  onChangeSettings,
}: WidgetEditorProps<TestimonialsContent, TestimonialsSettings>) {
  const addItem = () => {
    const newItem = {
      id: Math.random().toString(36).slice(2, 9),
      quote: "Working with Alex was exceptionally smooth. Thoughtful architecture and unmatched visual execution.",
      author: "Sarah Chen",
      role: "Head of Design, Linear Systems",
      avatarUrl: "",
    };
    onChangeContent({ items: [...content.items, newItem] });
  };

  const removeItem = (idx: number) => {
    if (content.items.length <= 1) return;
    const updated = content.items.filter((_, i) => i !== idx);
    onChangeContent({ items: updated });
  };

  const updateItem = (idx: number, patch: Partial<(typeof content.items)[0]>) => {
    const updated = content.items.map((item, i) =>
      i === idx ? { ...item, ...patch } : item
    );
    onChangeContent({ items: updated });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Section Header (optional)
        </label>
        <input
          type="text"
          value={content.heading || ""}
          onChange={(e) => onChangeContent({ heading: e.target.value })}
          placeholder="Collaborator Endorsements"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-theme-text-muted">
            Quotes ({content.items.length})
          </span>
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1 text-xs font-semibold text-foreground hover:underline"
          >
            <Plus className="h-3 w-3" />
            Add quote
          </button>
        </div>

        {content.items.map((item, idx) => (
          <div
            key={item.id}
            className="rounded-lg border border-border bg-theme-bg-subtle p-3 space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-theme-text-muted">
                Quote #{idx + 1}
              </span>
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
              rows={3}
              value={item.quote}
              onChange={(e) => updateItem(idx, { quote: e.target.value })}
              placeholder="The quote itself..."
              className="w-full rounded border border-border bg-background px-2.5 py-1.5 text-xs text-foreground focus:outline-none resize-none"
            />

            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={item.author}
                onChange={(e) => updateItem(idx, { author: e.target.value })}
                placeholder="Author Name"
                className="w-full rounded border border-border bg-background px-2.5 py-1 text-xs text-foreground focus:outline-none"
              />
              <input
                type="text"
                value={item.role || ""}
                onChange={(e) => updateItem(idx, { role: e.target.value })}
                placeholder="Role / Org"
                className="w-full rounded border border-border bg-background px-2.5 py-1 text-xs text-foreground focus:outline-none"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
            Display Style
          </label>
          <select
            value={settings.style || "cards"}
            onChange={(e) =>
              onChangeSettings({ style: e.target.value as "cards" | "editorial" })
            }
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
          >
            <option value="cards">Bordered Cards</option>
            <option value="editorial">Editorial Dividers</option>
          </select>
        </div>

        <div className="flex items-center pt-5">
          <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-foreground">
            <input
              type="checkbox"
              checked={settings.showAvatars}
              onChange={(e) => onChangeSettings({ showAvatars: e.target.checked })}
              className="rounded border-border text-foreground"
            />
            <span>Show author avatar</span>
          </label>
        </div>
      </div>
    </div>
  );
}

function TestimonialsRenderer({
  content,
  settings,
}: WidgetRendererProps<TestimonialsContent, TestimonialsSettings>) {
  const isEditorial = settings.style === "editorial";

  return (
    <div className="w-full space-y-4">
      {content.heading && (
        <h3 className="text-xs font-mono uppercase tracking-wider text-theme-text-muted px-1">
          {sanitizePlainText(content.heading)}
        </h3>
      )}

      <div className={isEditorial ? "divide-y divide-theme-border/60" : "space-y-3"}>
        {content.items.map((item) => {
          const avatar = sanitizeUrl(item.avatarUrl);
          const authorInitials = item.author
            .split(" ")
            .map((n) => n[0])
            .filter(Boolean)
            .slice(0, 2)
            .join("")
            .toUpperCase();

          return (
            <div
              key={item.id}
              className={
                isEditorial
                  ? "py-5 first:pt-0 last:pb-0"
                  : "rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg p-5 shadow-xs"
              }
            >
              <div className="flex items-start gap-3">
                <Quote className="h-4 w-4 shrink-0 text-theme-text-muted/60 mt-1" />
                <p className="text-sm sm:text-[15px] leading-relaxed text-theme-text italic flex-1">
                  &ldquo;{sanitizePlainText(item.quote)}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 mt-4 pt-3 border-t border-theme-border/40">
                {settings.showAvatars && (
                  <div className="h-8 w-8 rounded-full bg-theme-bg-subtle border border-theme-border flex items-center justify-center text-xs font-semibold text-theme-text shrink-0">
                    {avatar && avatar !== "#" ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={avatar}
                        alt={item.author}
                        className="h-full w-full rounded-full object-cover"
                      />
                    ) : (
                      authorInitials || "U"
                    )}
                  </div>
                )}

                <div className="min-w-0">
                  <h5 className="text-xs font-semibold text-theme-text truncate">
                    {sanitizePlainText(item.author)}
                  </h5>
                  {item.role && (
                    <p className="text-[11px] text-theme-text-muted truncate mt-0.5">
                      {sanitizePlainText(item.role)}
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export const testimonialsWidget: WidgetDefinition<TestimonialsContent, TestimonialsSettings> = {
  type: "testimonials",
  name: "Testimonials",
  description: "Display client quotes and testimonials with author role and badge.",
  category: "content",
  icon: MessageSquareQuote,
  schemaVersion: 1,
  contentSchema: testimonialsContentSchema,
  settingsSchema: testimonialsSettingsSchema,
  defaultContent: {
    heading: "Collaborator Endorsements",
    items: [
      {
        id: "t1",
        quote: "Alex has a rare instinct for product clarity and engineering precision. Everything shipped was pixel-perfect and on schedule.",
        author: "Sarah Chen",
        role: "VP of Product, Acumen Design",
        avatarUrl: "",
      },
    ],
  },
  defaultSettings: {
    showAvatars: true,
    style: "cards",
  },
  Editor: TestimonialsEditor,
  Renderer: TestimonialsRenderer,
};
