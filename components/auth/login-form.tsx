"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signInAction } from "@/modules/auth/actions";
import { Loader2 } from "lucide-react";

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(signInAction, null);

  return (
    <form action={formAction} className="space-y-5">
      {state?.error && (
        <div
          role="alert"
          className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-600 dark:text-red-400"
        >
          {state.error}
        </div>
      )}

      <div>
        <label
          htmlFor="email"
          className="block text-xs font-semibold uppercase tracking-[0.08em] text-theme-text-muted mb-2"
        >
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@domain.com"
          className="h-10 w-full rounded-lg border border-border bg-transparent px-3.5 text-sm text-foreground placeholder:text-theme-text-muted/60 focus:border-foreground focus:outline-none transition-fast"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label
            htmlFor="password"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-theme-text-muted"
          >
            Password
          </label>
          <Link
            href="/reset"
            className="text-xs text-theme-text-muted hover:text-foreground hover:underline transition-fast"
          >
            Forgot password?
          </Link>
        </div>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          placeholder="••••••••"
          className="h-10 w-full rounded-lg border border-border bg-transparent px-3.5 text-sm text-foreground placeholder:text-theme-text-muted/60 focus:border-foreground focus:outline-none transition-fast"
        />
      </div>

      {/* CTA: full-width, 44px, solid black, 15px weight 500, no arrow */}
      <button
        type="submit"
        disabled={isPending}
        className="w-full h-11 inline-flex items-center justify-center rounded-lg bg-foreground px-4 text-[15px] font-medium text-background hover:opacity-85 disabled:opacity-50 transition-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
      >
        {isPending ? (
          <span className="inline-flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Signing in...</span>
          </span>
        ) : (
          <span>Sign in</span>
        )}
      </button>

      {/* Footer link: 14px muted, centered, one line, inline link with hover-underline */}
      <p className="text-center text-sm text-theme-text-muted pt-3">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="text-foreground hover:underline font-medium">
          Create account
        </Link>
      </p>
    </form>
  );
}

