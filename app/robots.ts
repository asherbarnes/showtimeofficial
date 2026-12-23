import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/metadata";

/**
 * Crawlers, including Googlebot, may fetch every page plus CSS and JS.
 * Indexing of individual pages is controlled with meta robots, not by
 * blocking the crawl. Hall of Fame stays noindex until publication approval.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(siteUrl ? { sitemap: new URL("/sitemap.xml", siteUrl).toString() } : {}),
  };
}
