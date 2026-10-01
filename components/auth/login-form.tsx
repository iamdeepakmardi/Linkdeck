"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signInAction } from "@/modules/auth/actions";
import { ArrowRight, Loader2 } from "lucide-react";

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(signInAction, null);

  return (
    <form action={formAction} className="space-y-5 text-black">
      {state?.error && (
        <div
          role="alert"
          className="rounded-xl border-2 border-black bg-[#FF6B8B] p-3 text-xs font-bold text-black shadow-[2px_2px_0px_0px_#000000]"
        >
          {state.error}
        </div>
      )}

      <div>
        <label
          htmlFor="email"
          className="block text-xs font-black uppercase tracking-wider text-black mb-1.5"
        >
          Email Address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@domain.com"
          className="h-11 w-full rounded-xl border-2 border-black bg-[#FAF8F5] px-3.5 text-sm font-medium text-black placeholder:text-black/40 focus:bg-white focus:shadow-[3px_3px_0px_0px_#000000] focus:outline-none transition-all duration-140"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label
            htmlFor="password"
            className="block text-xs font-black uppercase tracking-wider text-black"
          >
            Password
          </label>
          <Link
            href="/reset"
            className="text-xs font-bold text-black/70 hover:text-black hover:underline"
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
          className="h-11 w-full rounded-xl border-2 border-black bg-[#FAF8F5] px-3.5 text-sm font-medium text-black placeholder:text-black/40 focus:bg-white focus:shadow-[3px_3px_0px_0px_#000000] focus:outline-none transition-all duration-140"
        />
      </div>

      {/* Tactile Neo-Brutalist Submit Button */}
      <button
        type="submit"
        disabled={isPending}
        className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFE600] text-black border-2 sm:border-3 border-black text-sm font-black uppercase tracking-wider shadow-[4px_4px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none active:translate-x-[3px] active:translate-y-[3px] disabled:opacity-50 transition-all duration-140 cursor-pointer focus-brutal"
      >
        {isPending ? (
          <span className="inline-flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin stroke-[3]" />
            <span>Signing in...</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-2">
            <span>Sign In</span>
            <ArrowRight className="h-4 w-4 stroke-[3]" />
          </span>
        )}
      </button>

      {/* Footer link */}
      <p className="text-center text-xs font-semibold text-black/70 pt-2">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="text-black font-black hover:underline">
          Create account →
        </Link>
      </p>
    </form>
  );
}
