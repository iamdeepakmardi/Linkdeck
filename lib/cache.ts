/**
 * Purges the Cloudflare edge cache for a specific public username route.
 * Explicitly adheres to Linkdeck ADR-003: no revalidateTag / revalidatePath.
 */
export async function purgePublicPageCache(
  username: string,
  baseUrl?: string
): Promise<{ success: boolean; url: string }> {
  const host =
    baseUrl ||
    process.env.NEXT_PUBLIC_APP_URL ||
    (typeof window !== "undefined" ? window.location.origin : "http://localhost:8787");

  const url = `${host.replace(/\/$/, "")}/${encodeURIComponent(username)}`;

  try {
    // In Cloudflare Workers environment, caches.default is available on the global scope
    if (typeof caches !== "undefined" && "default" in caches) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const cache = (caches as any).default;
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
