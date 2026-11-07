import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site-url";
import { getIndexableRoutes } from "@/lib/routes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return getIndexableRoutes().map((route) => ({
    url: absoluteUrl(route.path),
    lastModified: route.lastModified ? new Date(route.lastModified) : now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
