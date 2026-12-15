import type { MetadataRoute } from "next";
import { ALLOW_INDEXING, SITE_URL } from "@/lib/site";

// Dynamic so flipping ALLOW_INDEXING takes effect on restart rather than
// requiring the file to be regenerated at build time.
export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  if (!ALLOW_INDEXING) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    };
  }

  return {
    // Report pages are private links sent by email: never crawled.
    rules: [{ userAgent: "*", allow: "/", disallow: "/seo-audit/report/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
