import cards from "./archive.json";
import { SITE_URL } from "@/lib/site";
import { getSupabase } from "@/lib/supabase";

/**
 * Read access to the `pages_exchangefour` view — published SEO content written by the
 * separate Python service.
 *
 * `path` is the single source of truth for routing (e.g. "/blog/some-slug").
 * `url` is denormalised display data only: it has a host baked into it, and a
 * stored host does not survive a domain change — which is exactly what caused
 * canonical tags to point at 404s before this column existed. Nothing in here
 * routes, links, or canonicalises off `url`.
 *
 * The site view restricts reads to Exchange Four published rows. Every query filters
 * on status explicitly anyway: it documents intent at the call site and keeps
 * the app correct if the policy is ever loosened.
 */

type ArchiveCard = { file: string; alt: string; offer: string };
const archive: Record<string, ArchiveCard> = cards;

export type PageRow = {
  archive?: ArchiveCard;
  /** Authoritative route, host-relative. Use this for links and canonicals. */
  path: string | null;
  /** Denormalised absolute URL. Display/debugging only — never for routing. */
  url: string | null;
  title: string | null;
  body_html: string | null;
  body_markdown: string | null;
  target_keyword: string | null;
  /**
   * Not yet a column on `pages` — declared optional so it flows through the
   * moment the content pipeline adds it, with no code change here. Until then
   * the article route derives a description from the body. A target keyword is
   * a search phrase, not a summary, and must never be used for this.
   */
  meta_description?: string | null;
  /**
   * Search-result title, separate from `title` so the two can differ — a `<h1>`
   * can run long, a `<title>` gets truncated around 60 characters. Also not yet
   * a column on `pages`, so every article currently falls back to `title`.
   *
   * Deliberately absent from LIST_COLUMNS below: PostgREST errors on a column
   * that does not exist, so naming it there would break the whole blog index
   * until the pipeline adds it. `getPublishedPageByPath` selects `*`, which
   * simply omits the key until then.
   */
  meta_title?: string | null;
  featured_image_url: string | null;
  status: string | null;
  last_published: string | null;
  last_modified?: string | null;
  created_at: string | null;
};

/** Columns the index needs — no point pulling body_html for a list of links. */
const LIST_COLUMNS =
  "path, url, title, target_keyword, featured_image_url, status, last_published, created_at";

/** Leading slash, no trailing slash, so DB values and request paths compare equal. */
export function normalisePath(path: string): string {
  const withLeading = path.startsWith("/") ? path : `/${path}`;
  return withLeading.replace(/\/+$/, "") || "/";
}

// Restrict the fallback to the pre-migration archive. Reviewed CMS artwork wins.
export function withArchiveCard(page: PageRow): PageRow {
  if (!page.path || page.featured_image_url) return page;
  const card = archive[normalisePath(page.path)];
  if (!card) return page;
  return { ...page, archive: card, featured_image_url: SITE_URL + "/images/" + card.file };
}

export async function listPublishedPages(): Promise<PageRow[]> {
  const { data, error } = await getSupabase()
    .from("pages_exchangefour")
    .select(LIST_COLUMNS)
    .eq("status", "published")
    // last_published is nullable; nulls sort last so rows without a date don't
    // jump to the top.
    .order("last_published", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false, nullsFirst: false });

  if (error) throw new Error(`Supabase listPublishedPages failed: ${error.message}`);
  return ((data ?? []) as PageRow[]).map(withArchiveCard);
}

/**
 * Exact lookup on the authoritative column.
 *
 * This replaces the previous approach of LIKE-matching `url`'s trailing segment
 * and then re-checking in JS. With `path` there is nothing to infer: one
 * equality filter, no wildcards to escape, and no way for the index's links and
 * this lookup to disagree.
 */
export async function getPublishedPageByPath(path: string): Promise<PageRow | null> {
  const target = normalisePath(path);
  if (target === "/") return null;

  const { data, error } = await getSupabase()
    .from("pages_exchangefour")
    .select("*")
    .eq("status", "published")
    .eq("path", target)
    .limit(1);

  if (error) throw new Error(`Supabase getPublishedPageByPath failed: ${error.message}`);
  const page = ((data ?? []) as PageRow[])[0];
  return page ? withArchiveCard(page) : null;
}
