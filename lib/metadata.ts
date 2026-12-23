import type { Metadata } from "next";
import { business } from "./site";

/**
 * Canonical URLs, metadataBase and the sitemap need an absolute origin.
 * SITE_URL wins when set. On a Vercel production build, fall back to the
 * project's production host so the live site can publish a sitemap without
 * hard-coding a domain. Preview and local builds stay without an origin.
 */
function resolveSiteUrl(): URL | undefined {
  const configured = process.env.SITE_URL?.trim();
  if (configured) return new URL(configured);

  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (process.env.VERCEL_ENV === "production" && productionHost) {
    const host = productionHost.replace(/^https?:\/\//, "");
    return new URL(`https://${host}`);
  }

  return undefined;
}

export const siteUrl: URL | undefined = resolveSiteUrl();

/**
 * Indexing stays off for local and preview builds. Production is indexable
 * unless ALLOW_INDEXING is explicitly "false". ALLOW_INDEXING=true still
 * turns indexing on for a non-production build.
 */
export const allowIndexing =
  process.env.ALLOW_INDEXING === "true" ||
  (process.env.VERCEL_ENV === "production" && process.env.ALLOW_INDEXING !== "false");

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
};

export function pageMetadata({ title, description, path }: PageMetaInput): Metadata {
  return {
    title,
    description,
    alternates: siteUrl ? { canonical: path } : undefined,
    openGraph: {
      title: `${title} | ${business.name}`,
      description,
      url: siteUrl ? path : undefined,
    },
  };
}
