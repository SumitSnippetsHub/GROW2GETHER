import type { MetadataRoute } from "next";
import { sitemapPages } from "@/lib/sitemap";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const seen = new Set<string>();

  return sitemapPages().flatMap((entry) => {
    const url = absoluteUrl(entry.path);
    if (seen.has(url)) return [];
    seen.add(url);
    return [
      {
        url,
        lastModified: entry.lastModified,
        changeFrequency: entry.changeFrequency,
        priority: entry.priority,
        ...(entry.images ? { images: entry.images } : {}),
      },
    ];
  });
}
