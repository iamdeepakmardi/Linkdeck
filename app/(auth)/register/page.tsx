import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/auth/register-form";
import { Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Create Account — Linkdeck",
  description: "Start with links. Grow into a personal website with Linkdeck.",
};

interface RegisterPageProps {
  searchParams?: Promise<{ username?: string }>;
}

export default async function RegisterPage({ searchParams }: RegisterPageProps) {
  const resolvedParams = searchParams ? await searchParams : {};
  const requestedUsername = resolvedParams?.username || "";

  return (
    <div className="w-full">
      {/* Brand box & header */}
      <div className="mb-6 flex items-center justify-between">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 focus-brutal rounded-md"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-black bg-[#FFE600] shadow-[2px_2px_0px_0px_#000000] group-hover:translate-x-[1px] group-hover:translate-y-[1px] group-hover:shadow-none transition-all duration-140">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-black"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="10" height="10" rx="1.5" />
              <rect x="11" y="11" width="10" height="10" rx="1.5" />
            </svg>
          </div>
          <span className="text-xl font-black tracking-tight text-black">
            LINKDECK
          </span>
        </Link>

        <span className="rounded-md border-2 border-black bg-[#A6FAE2] px-2 py-0.5 text-[10px] font-mono font-black uppercase text-black shadow-[1.5px_1.5px_0px_0px_#000000]">
          REGISTER
        </span>
      </div>

      {/* Main Neo-Brutalist Form Card */}
      <div className="rounded-3xl border-3 border-black bg-white p-7 sm:p-9 shadow-[6px_6px_0px_0px_#000000]">
        {/* Reserved Handle Notification if passed from landing */}
        {requestedUsername && (
          <div className="mb-5 flex items-center justify-between rounded-xl border-2 border-black bg-[#A6FAE2] p-3 shadow-[2px_2px_0px_0px_#000000]">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 stroke-[3] text-black" />
              <span className="text-xs font-mono font-black uppercase text-black">
                Reserved: linkdeck.app/{requestedUsername}
              </span>
            </div>
            <span className="text-[10px] font-mono font-bold bg-white px-1.5 py-0.5 rounded border border-black text-black">
              LOCKED
            </span>
          </div>
        )}

        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-black">
            Create your account.
          </h1>
          <p className="text-sm font-medium text-black/75 mt-1.5 leading-relaxed">
            Claim your Linkdeck handle and set up your modular bio in under 60 seconds.
          </p>
        </div>

        <RegisterForm initialUsername={requestedUsername} />
      </div>
    </div>
  );
}
