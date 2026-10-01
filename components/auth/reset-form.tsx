"use client";

import { useActionState } from "react";
import Link from "next/link";
import { resetPasswordAction } from "@/modules/auth/actions";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

export function ResetPasswordForm() {
  const [state, formAction, isPending] = useActionState(resetPasswordAction, null);

  if (state?.success) {
    return (
      <div className="rounded-2xl border-3 border-black bg-[#A6FAE2] p-6 text-center space-y-4 shadow-[4px_4px_0px_0px_#000000] text-black">
        <CheckCircle2 className="mx-auto h-10 w-10 text-black stroke-[2.5]" />
        <div>
          <h3 className="font-black text-lg text-black uppercase">Reset Link Dispatched</h3>
          <p className="text-xs font-semibold text-black/80 mt-1">{state.message}</p>
        </div>
        <div className="pt-2">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-black bg-white px-5 py-2.5 text-xs font-black uppercase tracking-wider text-black shadow-[2px_2px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-140"
          >
            <ArrowLeft className="h-3.5 w-3.5 stroke-[3]" />
            <span>Back to Sign In</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4 text-black">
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
          Account Email Address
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

      {/* Tactile Neo-Brutalist Submit Button */}
      <button
        type="submit"
        disabled={isPending}
        className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFE600] text-black border-2 sm:border-3 border-black text-sm font-black uppercase tracking-wider shadow-[4px_4px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none active:translate-x-[3px] active:translate-y-[3px] disabled:opacity-50 transition-all duration-140 cursor-pointer focus-brutal mt-2"
      >
        {isPending ? (
          <span className="inline-flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin stroke-[3]" />
            <span>Sending link...</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-2">
            <span>Send Recovery Email</span>
            <ArrowRight className="h-4 w-4 stroke-[3]" />
          </span>
        )}
      </button>

      {/* Footer link */}
      <p className="text-center text-xs font-semibold text-black/70 pt-2">
        Remember your password?{" "}
        <Link href="/login" className="text-black font-black hover:underline">
          Sign in →
        </Link>
      </p>
    </form>
  );
}
