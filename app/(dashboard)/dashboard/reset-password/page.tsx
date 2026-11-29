"use client";

import { useActionState } from "react";
import Link from "next/link";
import { updatePasswordAction } from "@/modules/auth/actions";
import { ArrowRight, CheckCircle2, KeyRound, Loader2 } from "lucide-react";

export default function ResetPasswordDashboardPage() {
  const [state, formAction, isPending] = useActionState(updatePasswordAction, null);

  return (
    <div className="mx-auto max-w-md px-4 py-12 text-black">
      <div className="rounded-3xl border-3 border-black bg-white p-7 shadow-[6px_6px_0px_0px_#000000] space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-black bg-[#FFE600] shadow-[2px_2px_0px_0px_#000]">
            <KeyRound className="h-5 w-5 stroke-[2.5]" />
          </div>
          <div>
            <h1 className="text-xl font-black uppercase tracking-tight">Set New Password</h1>
            <p className="text-xs font-medium text-neutral-600">
              Choose a strong password for your Linkdeck account.
            </p>
          </div>
        </div>

        {state?.success ? (
          <div className="rounded-2xl border-2 border-black bg-[#A6FAE2] p-5 text-center space-y-4 shadow-[3px_3px_0px_0px_#000]">
            <CheckCircle2 className="mx-auto h-8 w-8 stroke-[2.5]" />
            <p className="text-xs font-bold">{state.message}</p>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-black bg-[#FFE600] px-4 py-2 text-xs font-black uppercase shadow-[2px_2px_0px_0px_#000]"
            >
              <span>Go to Dashboard</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[3]" />
            </Link>
          </div>
        ) : (
          <form action={formAction} className="space-y-4">
            {state?.error && (
              <div
                role="alert"
                className="rounded-xl border-2 border-black bg-[#FF6B8B] p-3 text-xs font-bold shadow-[2px_2px_0px_0px_#000]"
              >
                {state.error}
              </div>
            )}

            <div>
              <label
                htmlFor="password"
                className="block text-xs font-black uppercase tracking-wider mb-1.5"
              >
                New Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                minLength={6}
                required
                placeholder="••••••••"
                className="h-11 w-full rounded-xl border-2 border-black bg-[#FAF8F5] px-3.5 text-sm font-medium focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-xs font-black uppercase tracking-wider mb-1.5"
              >
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                minLength={6}
                required
                placeholder="••••••••"
                className="h-11 w-full rounded-xl border-2 border-black bg-[#FAF8F5] px-3.5 text-sm font-medium focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-xl border-2 border-black bg-[#FFE600] text-xs font-black uppercase tracking-wider shadow-[3px_3px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none disabled:opacity-50 transition-all duration-140 cursor-pointer"
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Updating...</span>
                </>
              ) : (
                <>
                  <span>Update Password</span>
                  <ArrowRight className="h-4 w-4 stroke-[3]" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
