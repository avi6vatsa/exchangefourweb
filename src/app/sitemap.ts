import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { listPublishedPages, normalisePath } from "@/lib/pages";

// Newly published articles appear in the sitemap without a redeploy.
export const dynamic = "force-dynamic";

const STATIC_ROUTES = [
  "",
  "/about",
  "/services",
  "/contact",
  // "/seo-audit" goes here at launch (Plan 2), when its noindex comes off.
  "/blog",
  "/legals/terms-and-conditions",
  "/legals/privacy-policy",
  "/legals/cookie-policy",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === "" || path === "/blog" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/legals/") ? 0.3 : 0.7,
  }));

  let articleEntries: MetadataRoute.Sitemap = [];
  try {
    const pages = await listPublishedPages();
    articleEntries = pages.flatMap((page) => {
      // Authoritative route from `path`; host comes from SITE_URL, never from
      // the stored `url`.
      if (!page.path) return [];
      const path = normalisePath(page.path);
      const stamp = page.last_published ?? page.created_at;
      const lastModified = stamp && !Number.isNaN(new Date(stamp).getTime())
        ? new Date(stamp)
        : now;
      return [{
        url: `${SITE_URL}${path}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      }];
    });
  } catch {
    // A content-store outage must not take the whole sitemap down — better to
    // serve the static routes than to return a 500 to a crawler.
  }

  return [...staticEntries, ...articleEntries];
}
