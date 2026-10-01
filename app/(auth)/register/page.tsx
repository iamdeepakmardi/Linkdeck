import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Create Account — Linkdeck",
  description: "Start with links. Grow into a personal website with Linkdeck.",
};

export default function RegisterPage() {
  return (
    <div className="w-full">
      {/* Wordmark top-left of the pane at 20px, muted */}
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xl font-medium tracking-tight text-theme-text-muted hover:text-foreground transition-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 rounded-sm"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="11" height="11" rx="1.5" />
            <rect x="10" y="10" width="11" height="11" rx="1.5" />
          </svg>
          <span>Linkdeck</span>
        </Link>
      </div>

      <div className="mb-8">
        <h1 className="text-[32px] font-normal leading-tight tracking-tight text-foreground font-display">
          Create your account.
        </h1>
        <p className="text-[15px] leading-relaxed text-theme-text-muted mt-2 max-w-[40ch]">
          Claim your Linkdeck and start with a minimal, beautiful link page.
        </p>
      </div>

      <RegisterForm />
    </div>
  );
}

