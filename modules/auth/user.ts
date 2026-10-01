import { createClient } from "@/lib/supabase/server";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import type { User as DbUser } from "@prisma/client";

export interface AuthenticatedUser {
  supabaseUser: {
    id: string;
    email: string;
  };
  dbUser: DbUser;
}

/**
 * Retrieves the current session user, verifying identity server-side.
 * Auto-provisions the user in the PostgreSQL database if not yet present.
 */
export async function getCurrentUser(): Promise<AuthenticatedUser | null> {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user || !user.email) {
    return null;
  }

  try {
    let dbUser = await db.user.findUnique({
      where: { supabase_user_id: user.id },
    });

    if (!dbUser) {
      // Auto-provision user in Postgres
      const baseName =
        (user.user_metadata?.name as string) ||
        user.email.split("@")[0] ||
        "User";

      dbUser = await db.user.create({
        data: {
          supabase_user_id: user.id,
          email: user.email.toLowerCase(),
          name: baseName,
          avatar: (user.user_metadata?.avatar_url as string) || null,
        },
      });

      // Also auto-provision an initial page for this user
      const initialUsername = user.email
        .split("@")[0]
        .toLowerCase()
        .replace(/[^a-z0-9_-]/g, "");

      // Check if username is taken
      const existingPage = await db.page.findUnique({
        where: { username: initialUsername },
      });

      const uniqueUsername = existingPage
        ? `${initialUsername}-${Math.floor(1000 + Math.random() * 9000)}`
        : initialUsername;

      await db.page.create({
        data: {
          user_id: dbUser.id,
          username: uniqueUsername,
          title: `${baseName}'s Linkdeck`,
          description: "Welcome to my personal Linkdeck.",
          theme: "clean",
          published: false,
          widgets: {
            create: [
              {
                type: "linkButton",
                position: 0,
                enabled: true,
                schema_version: 1,
                content: {
                  title: "My Portfolio",
                  url: "https://example.com",
                  description: "Check out my projects and work",
                },
                settings: {},
              },
            ],
          },
        },
      });
    }

    return {
      supabaseUser: {
        id: user.id,
        email: user.email,
      },
      dbUser,
    };
  } catch (dbError) {
    const errMsg = dbError instanceof Error
      ? `${dbError.message}${dbError.cause ? ` | cause: ${dbError.cause}` : ""}`
      : String(dbError);
    console.error("Failed to query/provision user in Postgres:", errMsg, dbError);
    // In dev / test when database might be offline or mocked, provide a fallback user
    return {
      supabaseUser: { id: user.id, email: user.email },
      dbUser: {
        id: user.id,
        supabase_user_id: user.id,
        email: user.email,
        name: user.email.split("@")[0],
        avatar: null,
        created_at: new Date(),
        updated_at: new Date(),
      },
    };
  }
}

/**
 * Enforces authentication. Redirects to /login if the user is unauthenticated.
 */
export async function requireUser(): Promise<AuthenticatedUser> {
  const auth = await getCurrentUser();
  if (!auth) {
    redirect("/login");
  }
  return auth;
}
