import React from "react";
import { z } from "zod";
import { Briefcase, Check, Plus, Trash2, ArrowRight } from "lucide-react";
import type { WidgetDefinition, WidgetEditorProps, WidgetRendererProps } from "../types";
import { sanitizePlainText, sanitizeUrl } from "../security";

const serviceItemSchema = z.object({
  id: z.string(),
  name: z.string().trim().min(1),
  price: z.string().trim().optional(),
  description: z.string().trim().max(300),
  deliverables: z.array(z.string()).default([]),
  ctaUrl: z.string().trim().optional(),
  ctaText: z.string().trim().default("Inquire"),
});

export const servicesContentSchema = z.object({
  sectionTitle: z.string().trim().max(80).optional(),
  services: z.array(serviceItemSchema).min(1),
});

export const servicesSettingsSchema = z.object({
  layout: z.enum(["cards", "list"]).default("cards"),
});

export type ServicesContent = z.infer<typeof servicesContentSchema>;
export type ServicesSettings = z.infer<typeof servicesSettingsSchema>;

function ServicesEditor({
  content,
  settings,
  onChangeContent,
  onChangeSettings,
}: WidgetEditorProps<ServicesContent, ServicesSettings>) {
  const addService = () => {
    const newService = {
      id: Math.random().toString(36).slice(2, 9),
      name: "Product Design Sprint",
      price: "$2,500",
      description: "Two-week deep dive from discovery through high-fidelity Figma prototypes.",
      deliverables: ["User journeys & wireframes", "Figma design system", "Interactive prototype"],
      ctaUrl: "mailto:alex@example.com",
      ctaText: "Book Sprint",
    };
    onChangeContent({ services: [...content.services, newService] });
  };

  const removeService = (idx: number) => {
    if (content.services.length <= 1) return;
    const updated = content.services.filter((_, i) => i !== idx);
    onChangeContent({ services: updated });
  };

  const updateService = (idx: number, patch: Partial<(typeof content.services)[0]>) => {
    const updated = content.services.map((item, i) =>
      i === idx ? { ...item, ...patch } : item
    );
    onChangeContent({ services: updated });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Section Title (optional)
        </label>
        <input
          type="text"
          value={content.sectionTitle || ""}
          onChange={(e) => onChangeContent({ sectionTitle: e.target.value })}
          placeholder="Services & Offerings"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-theme-text-muted">
            Service Packages ({content.services.length})
          </span>
          <button
            type="button"
            onClick={addService}
            className="inline-flex items-center gap-1 text-xs font-semibold text-foreground hover:underline"
          >
            <Plus className="h-3 w-3" />
            Add service
          </button>
        </div>

        {content.services.map((srv, idx) => (
          <div
            key={srv.id}
            className="rounded-lg border border-border bg-theme-bg-subtle p-3 space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <input
                type="text"
                value={srv.name}
                onChange={(e) => updateService(idx, { name: e.target.value })}
                placeholder="Service Name"
                className="w-full rounded border border-border bg-background px-2.5 py-1 text-xs text-foreground focus:outline-none font-semibold"
              />
              <input
                type="text"
                value={srv.price || ""}
                onChange={(e) => updateService(idx, { price: e.target.value })}
                placeholder="Price (e.g. $1,500)"
                className="w-24 rounded border border-border bg-background px-2.5 py-1 text-xs text-foreground focus:outline-none"
              />
              {content.services.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeService(idx)}
                  className="text-theme-text-muted hover:text-red-500 p-1"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <textarea
              rows={2}
              value={srv.description}
              onChange={(e) => updateService(idx, { description: e.target.value })}
              placeholder="Scope description..."
              className="w-full rounded border border-border bg-background px-2.5 py-1.5 text-xs text-foreground focus:outline-none resize-none"
            />

            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={srv.ctaText}
                onChange={(e) => updateService(idx, { ctaText: e.target.value })}
                placeholder="Button Label"
                className="w-full rounded border border-border bg-background px-2 py-1 text-xs text-foreground focus:outline-none"
              />
              <input
                type="text"
                value={srv.ctaUrl || ""}
                onChange={(e) => updateService(idx, { ctaUrl: e.target.value })}
                placeholder="URL or mailto:"
                className="w-full rounded border border-border bg-background px-2 py-1 text-xs text-foreground focus:outline-none"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="pt-2 border-t border-border">
        <label className="block text-xs font-semibold uppercase tracking-wider text-theme-text-muted mb-1">
          Layout Style
        </label>
        <select
          value={settings.layout}
          onChange={(e) => onChangeSettings({ layout: e.target.value as "cards" | "list" })}
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
        >
          <option value="cards">Bordered Cards</option>
          <option value="list">Minimal Row List</option>
        </select>
      </div>
    </div>
  );
}

function ServicesRenderer({
  content,
  settings,
  isEditorPreview,
}: WidgetRendererProps<ServicesContent, ServicesSettings>) {
  const isList = settings.layout === "list";

  return (
    <div className="w-full space-y-4">
      {content.sectionTitle && (
        <h3 className="text-xs font-mono uppercase tracking-wider text-theme-text-muted px-1">
          {sanitizePlainText(content.sectionTitle)}
        </h3>
      )}

      <div className={isList ? "divide-y divide-theme-border/60" : "space-y-3"}>
        {content.services.map((srv) => {
          const safeCta = sanitizeUrl(srv.ctaUrl);

          if (isList) {
            return (
              <div
                key={srv.id}
                className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-semibold text-theme-text truncate">
                      {sanitizePlainText(srv.name)}
                    </h4>
                    {srv.price && (
                      <span className="text-xs font-mono font-medium text-theme-text-muted">
                        · {sanitizePlainText(srv.price)}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-theme-text-muted leading-relaxed mt-0.5">
                    {sanitizePlainText(srv.description)}
                  </p>
                </div>

                {srv.ctaUrl && (
                  <div className="shrink-0">
                    {isEditorPreview ? (
                      <div className="inline-flex items-center gap-1 text-xs font-semibold text-theme-text">
                        <span>{sanitizePlainText(srv.ctaText) || "Inquire"}</span>
                        <ArrowRight className="h-3 w-3" />
                      </div>
                    ) : (
                      <a
                        href={safeCta}
                        target={safeCta.startsWith("mailto:") ? undefined : "_blank"}
                        rel={safeCta.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-theme-text hover:opacity-75 transition-opacity"
                      >
                        <span>{sanitizePlainText(srv.ctaText) || "Inquire"}</span>
                        <ArrowRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          }

          return (
            <div
              key={srv.id}
              className="rounded-[var(--radius,12px)] border border-theme-border bg-theme-bg p-5 hover:border-theme-text/60 transition-all duration-140 ease-out shadow-xs"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <h4 className="text-base font-semibold text-theme-text">
                  {sanitizePlainText(srv.name)}
                </h4>
                {srv.price && (
                  <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full border border-theme-border bg-theme-bg-subtle text-theme-text shrink-0">
                    {sanitizePlainText(srv.price)}
                  </span>
                )}
              </div>

              <p className="text-sm text-theme-text-muted leading-relaxed mb-4">
                {sanitizePlainText(srv.description)}
              </p>

              {srv.deliverables && srv.deliverables.length > 0 && (
                <ul className="mb-4 space-y-1.5 border-t border-theme-border/40 pt-3">
                  {srv.deliverables.map((item, dIdx) => (
                    <li
                      key={dIdx}
                      className="flex items-center gap-2 text-xs text-theme-text-muted"
                    >
                      <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                      <span>{sanitizePlainText(item)}</span>
                    </li>
                  ))}
                </ul>
              )}

              {srv.ctaUrl && (
                <div className="pt-1">
                  {isEditorPreview ? (
                    <div className="inline-flex items-center gap-1.5 rounded-lg border border-theme-border bg-theme-bg-subtle px-3.5 py-1.5 text-xs font-semibold text-theme-text">
                      <span>{sanitizePlainText(srv.ctaText) || "Inquire"}</span>
                      <ArrowRight className="h-3 w-3" />
                    </div>
                  ) : (
                    <a
                      href={safeCta}
                      target={safeCta.startsWith("mailto:") ? undefined : "_blank"}
                      rel={safeCta.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-theme-border bg-theme-bg-subtle px-3.5 py-1.5 text-xs font-semibold text-theme-text hover:border-theme-text transition-all duration-140"
                    >
                      <span>{sanitizePlainText(srv.ctaText) || "Inquire"}</span>
                      <ArrowRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export const servicesWidget: WidgetDefinition<ServicesContent, ServicesSettings> = {
  type: "services",
  name: "Services & Offerings",
  description: "Present consulting, freelance scopes, deliverables, and booking actions.",
  category: "conversion",
  icon: Briefcase,
  schemaVersion: 1,
  contentSchema: servicesContentSchema,
  settingsSchema: servicesSettingsSchema,
  defaultContent: {
    sectionTitle: "Available Services",
    services: [
      {
        id: "srv1",
        name: "Design System & UI Architecture",
        price: "$3,500+",
        description: "Complete scalable design tokens, accessible React component library, and documentation.",
        deliverables: ["Tailwind & Radix token architecture", "Component catalog", "Accessibility WCAG audit"],
        ctaUrl: "mailto:hello@example.com",
        ctaText: "Book Service",
      },
    ],
  },
  defaultSettings: {
    layout: "cards",
  },
  Editor: ServicesEditor,
  Renderer: ServicesRenderer,
};
