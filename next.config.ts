import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/ai-marketing": ["./src/app/ai-marketing/page.html"],
    "/ai-automation": ["./src/app/ai-automation/page.html"],
    "/services": ["./src/app/services/page.html"],
    "/conversational-ai": ["./src/app/conversational-ai/page.html"],
    "/growth-plan": ["./src/app/growth-plan/*"],
    "/growth-plan/thank-you": ["./src/app/growth-plan/*"],
  },
  /**
   * AVIF ahead of WebP. Next only serves a format the requesting browser
   * accepts, so this is additive — anything without AVIF support still gets
   * the WebP it gets today. Added because the audit's "improve image delivery"
   * finding was ~20KiB on a case study page, and AVIF typically lands 20-30%
   * under WebP at the same quality, which covers it without touching the
   * source files or the quality setting.
   */
  images: {
    formats: ["image/avif", "image/webp"],
  },

  /**
   * `trailingSlash: true` was tried, to match the reference serving
   * exchangefour.com/about/ — but it also applies to route handlers, which made
   * the API route this app had at the time 308-redirect and broke its contract.
   *
   * Not worth it: Next already answers the legacy /about/ form with a 308 to
   * /about, and a permanent redirect consolidates ranking signals perfectly
   * well. The trade was a real defect for a cosmetic URL difference.
   */

  async headers() {
    // Email links carry private tokens. Block external analytics and outbound referrers here.
    return [{
      source: "/seo-audit/report/:path*",
      headers: [
        { key: "Referrer-Policy", value: "no-referrer" },
        { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        { key: "Cache-Control", value: "private, no-store" },
        { key: "Content-Security-Policy", value: "script-src 'self' 'unsafe-inline'; connect-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; object-src 'none'; frame-ancestors 'self'" },
      ],
    }];
  },

  async redirects() {
    return [
      /**
       * Apex → www, preserving the path.
       *
       * The previous site was published on the bare domain, so Google has
       * exchangefour.com/about, /services and /contact indexed. GoDaddy's
       * domain forwarding only redirects the root — every deeper path 404s,
       * which drops those URLs from the index instead of passing their ranking
       * to the new location. Handling it here redirects the whole path space.
       *
       * `has.value` is compiled as `^<value>$` (see matchHas in
       * next/dist/shared/lib/router/utils/prepare-destination.js), so this
       * cannot also match www.exchangefour.com and self-redirect. The dot is
       * escaped because that value is a regex, not a literal.
       *
       * Inert until exchangefour.com is pointed at this service: no request
       * arrives with that Host until then.
       */
      {
        source: "/:path*",
        has: [{ type: "host", value: "exchangefour\\.com" }],
        destination: "https://www.exchangefour.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
