import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Sign In — Linkdeck",
  description: "Sign in to manage your Linkdeck page and widgets.",
};

export default function LoginPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl font-bold tracking-tight text-foreground">Welcome back</h1>
        <p className="text-sm text-theme-text-muted mt-1">
          Enter your credentials to access your Linkdeck.
        </p>
      </div>

      <LoginForm />
    </div>
  );
}
