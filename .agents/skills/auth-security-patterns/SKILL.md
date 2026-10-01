---
name: auth-security-patterns
description: >-
  Use this skill when designing, implementing, or reviewing authentication, authorization, session management, or access control in modern web applications. Covers Auth.js / NextAuth v5, Supabase Auth, Clerk, JWT vs secure HTTP-only cookies, OAuth2/OIDC, Role-Based Access Control (RBAC), multi-tenancy isolation, CSRF mitigation, and passwordless/Passkey flows.
---

# Authentication & Access Control Patterns

Architectural guidelines and secure implementation patterns for authentication, session handling, and authorization across full-stack applications.

---

## 1. Authentication Strategy Decision Matrix

| Mechanism | Best Suited For | Security Characteristics | Key Considerations |
|---|---|---|---|
| **HTTP-Only Secure Cookies + Sessions** | Web applications with SSR (Next.js, Remix, Rails) | Immune to XSS token theft; requires SameSite and CSRF protection | Recommended default for all browser-facing web apps |
| **Short-Lived JWT + Refresh Token Rotation** | Mobile apps, cross-domain APIs, distributed microservices | Stateless verification; revocation requires denylist or token versioning | Store refresh token in HTTP-only cookie; never store in `localStorage` |
| **Managed Auth (Supabase / Clerk / Auth0)** | Fast time-to-market, complex enterprise SSO (SAML/SCIM) | Offloads password hashing, MFA, account recovery, compliance | Plan for vendor lock-in and webhook sync to local DB |

---

## 2. Session & Cookie Security Essentials

When configuring session cookies:

```typescript
export const sessionCookieOptions = {
  httpOnly: true,                               // Prevent JavaScript access (XSS mitigation)
  secure: process.env.NODE_ENV === "production", // HTTPS only
  sameSite: "lax" as const,                     // Protects against most CSRF attacks
  path: "/",
  maxAge: 60 * 60 * 24 * 7,                     // 7 days
};
```

> [!WARNING]
> **Never store access tokens or sensitive sessions in `localStorage` or `sessionStorage`**. Any script injected via an XSS vulnerability can immediately exfiltrate tokens stored in web storage.

---

## 3. Server-Side Protection Patterns (Next.js 15 App Router)

### Middleware Boundary (Edge Routing Check)

Middleware acts as an initial guard, but **Server Components and Server Actions must always re-verify identity**.

```typescript
// middleware.ts
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const sessionToken = request.cookies.get("session_token")?.value;
  const { pathname } = request.nextUrl;

  const isAuthRoute = pathname.startsWith("/login") || pathname.startsWith("/register");
  const isProtectedRoute = pathname.startsWith("/dashboard") || pathname.startsWith("/settings");

  if (isProtectedRoute && !sessionToken) {
    const redirectUrl = new URL("/login", request.url);
    redirectUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(redirectUrl);
  }

  if (isAuthRoute && sessionToken) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/settings/:path*", "/login", "/register"],
};
```

### Server Component & Action Auth Guard (Data Boundary)

```typescript
// lib/auth/session.ts
import { cookies } from "next/headers";
import { cache } from "react";
import { db } from "@/lib/db";
import { users, sessions } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

// React cache deduplicates calls within the same request lifecycle
export const getCurrentUser = cache(async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get("session_token")?.value;
  if (!token) return null;

  const session = await db.query.sessions.findFirst({
    where: eq(sessions.token, token),
    with: { user: true },
  });

  if (!session || session.expiresAt < new Date()) {
    return null;
  }

  return session.user;
});

// Assertion helper for protected actions
export async function requireAuth() {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Unauthorized: You must be logged in to perform this action.");
  }
  return user;
}
```

---

## 4. Role-Based Access Control (RBAC) & Multi-Tenancy

### Permission Hierarchy

```typescript
export type Role = "owner" | "admin" | "member" | "viewer";

export const PERMISSIONS = {
  "links:create": ["owner", "admin", "member"],
  "links:delete": ["owner", "admin"],
  "workspace:billing": ["owner"],
  "workspace:settings": ["owner", "admin"],
  "analytics:view": ["owner", "admin", "member", "viewer"],
} as const;

export type Permission = keyof typeof PERMISSIONS;

export function hasPermission(role: Role, permission: Permission): boolean {
  return (PERMISSIONS[permission] as readonly string[]).includes(role);
}
```

### Multi-Tenant Isolation Rule

Every database query in a multi-tenant application **must** filter by `workspaceId` or `organizationId`:

```typescript
// Correct: Workspace boundary enforced
export async function getLinksForWorkspace(workspaceId: string, userId: string) {
  // 1. Verify user membership in workspace
  await verifyWorkspaceMembership(workspaceId, userId);

  // 2. Query scoped to workspace
  return await db
    .select()
    .from(links)
    .where(eq(links.workspaceId, workspaceId));
}

// INCORRECT: Missing tenant filter enables IDOR (Insecure Direct Object Reference)
// export async function getLink(linkId: string) {
//   return await db.select().from(links).where(eq(links.id, linkId));
// }
```

---

## 5. Security Checklist Before Merging Auth Code

- [ ] Passwords hashed with **Argon2id** or **bcrypt** (cost factor &ge; 12).
- [ ] Session tokens generated with cryptographically secure random bytes (`crypto.randomBytes(32)`).
- [ ] Constant-time comparison used for token verification (`crypto.timingSafeEqual`) to prevent timing attacks.
- [ ] Rate limiting applied to `/api/auth/*` endpoints (e.g., maximum 5 login attempts per minute per IP).
- [ ] Reset password and verification tokens expire within &le; 1 hour and invalidate after single use.
- [ ] CSRF mitigation configured on state-changing non-GET endpoints.
- [ ] Password reset endpoints do not leak user existence (generic: *"If an account exists, a reset email has been sent"*).
