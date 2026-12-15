/**
 * Site-level flags.
 *
 * Indexing is OPT-IN. Every Railway preview URL and every branch deploy stays
 * noindex unless ALLOW_INDEXING is explicitly "true", because the alternative
 * failure mode is severe: this app serves exchangefour.com's own content, so a
 * deployment that ships `Disallow: /` onto the live domain would deindex the
 * real site — days to cause, weeks to recover from.
 *
 * Read as a plain server env var (not NEXT_PUBLIC_) so the value is never
 * inlined into the client bundle.
 */
export const ALLOW_INDEXING = process.env.ALLOW_INDEXING === "true";

/** Canonical origin, used for metadataBase, sitemap URLs and canonical tags. */
export const SITE_URL = (
  process.env.SITE_URL ?? "https://www.exchangefour.com"
).replace(/\/+$/, "");

/**
 * GA4 measurement ID. Analytics is opt-in per environment for the same reason
 * indexing is: without this gate, every local run and preview deploy would
 * report into the production property and corrupt the numbers.
 *
 * NEXT_PUBLIC_ because gtag.js runs in the browser.
 */
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID;
