import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { isPrimaryAppHost, normalizeCustomDomain } from "@/modules/domains/utils";

export async function updateSession(request: NextRequest) {
  // Custom domain rewrite (DB-free: rewrites to internal route that queries Postgres)
  const hostHeader = request.headers.get("host");
  const pathname = request.nextUrl.pathname;
  if (
    !isPrimaryAppHost(hostHeader, process.env.NEXT_PUBLIC_APP_URL) &&
    !pathname.startsWith("/api") &&
    !pathname.startsWith("/_next") &&
    !pathname.startsWith("/_custom-domain")
  ) {
    const normalized = normalizeCustomDomain(hostHeader || "");
    if (normalized) {
      const rewriteUrl = request.nextUrl.clone();
      rewriteUrl.pathname = `/_custom-domain/${normalized}`;
      return NextResponse.rewrite(rewriteUrl);
    }
  }

  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key";

  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(
        cookiesToSet: Array<{
          name: string;
          value: string;
          options?: Parameters<typeof supabaseResponse.cookies.set>[2];
        }>
      ) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        supabaseResponse = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  });

  // IMPORTANT: Do NOT run Prisma or DB queries here.
  // Refresh the Auth session token cookie.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Coarse route guard for dashboard
  if (!user && pathname.startsWith("/dashboard")) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("redirectedFrom", pathname);
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
