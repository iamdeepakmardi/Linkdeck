"use server";

import { createClient } from "@/lib/supabase/server";
import { loginSchema, registerSchema, resetPasswordSchema } from "./schema";
import { usernameSchema } from "@/modules/profile/schema";
import { redirect } from "next/navigation";
import { getCurrentUser } from "./user";

export type AuthActionResult = {
  error?: string;
  success?: boolean;
  message?: string;
};

export async function signInAction(
  _prevState: AuthActionResult | null,
  formData: FormData
): Promise<AuthActionResult> {
  const rawData = {
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const validation = loginSchema.safeParse(rawData);
  if (!validation.success) {
    return { error: validation.error.errors[0]?.message || "Invalid input" };
  }

  const { email, password } = validation.data;
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: error.message };
  }

  // Provision user in Postgres upon sign in
  await getCurrentUser();

  redirect("/dashboard");
}

export async function signUpAction(
  _prevState: AuthActionResult | null,
  formData: FormData
): Promise<AuthActionResult> {
  const rawData = {
    email: formData.get("email"),
    password: formData.get("password"),
    name: formData.get("name"),
  };

  const rawClaimedUsername = formData.get("claimed_username");
  let claimedUsername: string | undefined;
  if (typeof rawClaimedUsername === "string" && rawClaimedUsername.trim() !== "") {
    const parsedUsername = usernameSchema.safeParse(rawClaimedUsername);
    if (parsedUsername.success) {
      claimedUsername = parsedUsername.data;
    }
  }

  const validation = registerSchema.safeParse(rawData);
  if (!validation.success) {
    return { error: validation.error.errors[0]?.message || "Invalid input" };
  }

  const { email, password, name } = validation.data;
  const supabase = await createClient();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        name,
        ...(claimedUsername ? { claimed_username: claimedUsername } : {}),
      },
    },
  });

  if (error) {
    return { error: error.message };
  }

  // If email confirmation is disabled or session is immediately active
  if (data.session) {
    await getCurrentUser();
    redirect("/dashboard");
  }

  return {
    success: true,
    message: "Check your email for the confirmation link to complete registration.",
  };
}

export async function signOutAction(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function resetPasswordAction(
  _prevState: AuthActionResult | null,
  formData: FormData
): Promise<AuthActionResult> {
  const rawData = {
    email: formData.get("email"),
  };

  const validation = resetPasswordSchema.safeParse(rawData);
  if (!validation.success) {
    return { error: validation.error.errors[0]?.message || "Invalid input" };
  }

  const { email } = validation.data;
  const supabase = await createClient();

  const origin =
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/auth/callback?next=/dashboard/reset-password`,
  });

  if (error) {
    return { error: error.message };
  }

  return {
    success: true,
    message: "Password reset link sent! Please check your email inbox.",
  };
}

export async function updatePasswordAction(
  _prevState: AuthActionResult | null,
  formData: FormData
): Promise<AuthActionResult> {
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");

  if (typeof password !== "string" || password.length < 6) {
    return { error: "Password must be at least 6 characters." };
  }

  if (password !== confirmPassword) {
    return { error: "Passwords do not match." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });

  if (error) {
    return { error: error.message };
  }

  return {
    success: true,
    message: "Password updated successfully! You can continue to your dashboard.",
  };
}
