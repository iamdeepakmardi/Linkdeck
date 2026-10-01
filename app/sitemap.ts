import type { MetadataRoute } from "next";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://linkdeck.dev";

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/login`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/register`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  try {
    const publishedPages = await db.page.findMany({
      where: { published: true },
      select: { username: true, updated_at: true },
      take: 1000,
    });

    const userPageRoutes: MetadataRoute.Sitemap = publishedPages.map((page) => ({
      url: `${baseUrl}/${page.username}`,
      lastModified: page.updated_at,
      changeFrequency: "weekly",
      priority: 0.9,
    }));

    return [...staticRoutes, ...userPageRoutes];
  } catch (error) {
    console.error("Failed to query published pages for sitemap:", error);
    return staticRoutes;
  }
}
