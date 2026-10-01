/**
 * Purges the Cloudflare edge cache for a specific public username route.
 * Explicitly adheres to Linkdeck ADR-003: no revalidateTag / revalidatePath.
 */
export async function purgePublicPageCache(
  username: string,
  baseUrl?: string
): Promise<{ success: boolean; url: string }> {
  let host =
    baseUrl ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_PUBLIC_APP_URL;

  if (!host) {
    try {
      const { headers } = await import("next/headers");
      const h = await headers();
      const hostHeader = h.get("x-forwarded-host") || h.get("host");
      const proto = h.get("x-forwarded-proto") || "https";
      if (hostHeader) {
        host = `${proto}://${hostHeader}`;
      }
    } catch {
      // Not in request context
    }
  }

  if (!host) {
    host = typeof window !== "undefined" ? window.location.origin : "https://linkdeck-preview.deepakmardi22.workers.dev";
  }

  // Ensure absolute URL with protocol
  if (!/^https?:\/\//i.test(host)) {
    host = `https://${host}`;
  }

  const url = `${host.replace(/\/$/, "")}/${encodeURIComponent(username)}`;

  try {
    // In Cloudflare Workers environment, caches.default is available on the global scope
    if (typeof caches !== "undefined" && "default" in caches) {
      const cache = (caches as unknown as { default: { delete(request: Request): Promise<boolean> } }).default;
      const request = new Request(url, { method: "GET" });
      const deleted = await cache.delete(request);
      return { success: Boolean(deleted), url };
    }

    return { success: true, url };
  } catch (error) {
    console.error(`[Cache Purge] Failed to purge cache for ${url}:`, error);
    return { success: false, url };
  }
}
