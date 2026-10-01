---
name: end-to-end-type-safety-zod
description: >-
  Use this skill when designing, implementing, or reviewing end-to-end type safety across the frontend and backend using TypeScript and Zod. Covers schema definition, runtime validation in Server Actions and Route Handlers, type inference (`z.infer`), form validation with React Hook Form, safe parsing (`safeParse`), custom refinements, and API error formatting.
---

# End-to-End Type Safety & Zod Validation

Senior TypeScript and Schema Engineering guide for building robust, end-to-end type-safe web applications using TypeScript 5+ and Zod.

---

## 1. Core Workflow

1. **Single Source of Truth**: Define the domain schema with Zod once. Derive TypeScript types using `z.infer<typeof Schema>`—never manually duplicate types and schemas.
2. **Server-Side Validation**: Validate all inbound payloads (Route Handlers, Server Actions, Webhooks) at the network boundary using `safeParse`.
3. **Client-Side Form Binding**: Connect schemas directly to UI forms via `@hookform/resolvers/zod` to share validation logic between frontend and backend.
4. **Strict Error Formatting**: Standardize validation error responses using `zodError.flatten()` or custom issue formatters for predictable UI consumption.

---

## 2. Shared Schema Architecture

Organize schemas in a shared library or path accessible to both client and server:

```
src/lib/schemas/
├── common.ts          # Pagination, IDs, search query schemas
├── auth.ts            # Login, register, password reset schemas
├── user.ts            # Profile update, preferences
└── links.ts           # Linkdeck specific CRUD schemas (URLs, slugs, tags)
```

### Pattern: Defining & Inferring

```typescript
import { z } from "zod";

// Base entity schema
export const linkCreateSchema = z.object({
  url: z.string().url("Must be a valid HTTP or HTTPS URL"),
  slug: z
    .string()
    .min(3, "Slug must be at least 3 characters")
    .max(50, "Slug cannot exceed 50 characters")
    .regex(/^[a-z0-9_-]+$/i, "Slug may only contain letters, numbers, hyphens, and underscores")
    .optional(),
  title: z.string().max(120).optional(),
  description: z.string().max(500).optional(),
  tags: z.array(z.string().min(1)).max(10).default([]),
  isActive: z.boolean().default(true),
});

// Infer static TypeScript types automatically
export type LinkCreateInput = z.infer<typeof linkCreateSchema>;

// Output / Response schema
export const linkResponseSchema = linkCreateSchema.extend({
  id: z.string().uuid(),
  clicks: z.number().int().nonnegative(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export type LinkResponse = z.infer<typeof linkResponseSchema>;
```

---

## 3. Server Actions & Route Handlers Validation

### Server Action Pattern

```typescript
"use server";

import { linkCreateSchema, type LinkCreateInput } from "@/lib/schemas/links";
import { revalidatePath } from "next/cache";

export type ActionState<T> = {
  success: boolean;
  data?: T;
  errors?: Record<string, string[]>;
  message?: string;
};

export async function createLinkAction(
  prevState: ActionState<any>,
  formData: FormData | LinkCreateInput
): Promise<ActionState<any>> {
  // If parsing FormData or raw object
  const rawData = formData instanceof FormData
    ? Object.fromEntries(formData.entries())
    : formData;

  const parsed = linkCreateSchema.safeParse(rawData);

  if (!parsed.success) {
    return {
      success: false,
      errors: parsed.error.flatten().fieldErrors,
      message: "Invalid input data. Please check the fields below.",
    };
  }

  try {
    // Call database / business logic with strictly typed parsed.data
    const newLink = await db.insert(links).values(parsed.data).returning();
    revalidatePath("/dashboard/links");
    return { success: true, data: newLink[0] };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to create link",
    };
  }
}
```

### Route Handler Pattern (`app/api/links/route.ts`)

```typescript
import { NextResponse } from "next/server";
import { linkCreateSchema } from "@/lib/schemas/links";

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const result = linkCreateSchema.safeParse(json);

    if (!result.success) {
      return NextResponse.json(
        {
          error: "Unprocessable Entity",
          details: result.error.flatten().fieldErrors,
        },
        { status: 422 }
      );
    }

    const created = await createLink(result.data);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
```

---

## 4. Client-Side Form Binding (React Hook Form + Zod)

```tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { linkCreateSchema, type LinkCreateInput } from "@/lib/schemas/links";

export function CreateLinkForm({ onSuccess }: { onSuccess?: () => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LinkCreateInput>({
    resolver: zodResolver(linkCreateSchema),
    defaultValues: {
      url: "",
      slug: "",
      isActive: true,
      tags: [],
    },
  });

  const onSubmit = async (data: LinkCreateInput) => {
    const res = await fetch("/api/links", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      onSuccess?.();
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="text-sm font-medium">Destination URL</label>
        <input
          {...register("url")}
          placeholder="https://example.com"
          className="w-full rounded border px-3 py-2"
        />
        {errors.url && (
          <p className="text-xs text-red-500 mt-1">{errors.url.message}</p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium">Custom Slug (Optional)</label>
        <input
          {...register("slug")}
          placeholder="my-link"
          className="w-full rounded border px-3 py-2"
        />
        {errors.slug && (
          <p className="text-xs text-red-500 mt-1">{errors.slug.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded bg-primary px-4 py-2 text-white font-medium disabled:opacity-50"
      >
        {isSubmitting ? "Creating..." : "Create Link"}
      </button>
    </form>
  );
}
```

---

## 5. Critical Best Practices & Anti-Patterns

| Category | Best Practice (Do) | Anti-Pattern (Don't) |
|---|---|---|
| **Parsing** | Always use `schema.safeParse(data)` to handle invalid data gracefully | Never use `schema.parse(data)` without try/catch in request paths (crashes runtime) |
| **Type Derivation** | Use `z.infer<typeof Schema>` | Writing manual `interface Link { ... }` that drifts from validation rules |
| **Transformations** | Use `.trim()`, `.toLowerCase()`, or `.transform()` at boundaries | Mutating raw request objects before validating |
| **Coercion** | Use `z.coerce.number()` or `z.coerce.boolean()` for query params | Casting strings to numbers manually with `parseInt` before passing to schema |
| **Refinements** | Use `.refine((val) => ..., { message })` for multi-field dependencies | Performing multi-field validation ad-hoc in controllers |
