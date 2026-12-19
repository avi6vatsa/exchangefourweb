import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { getPublishedPageByPath } from "@/lib/pages";
import { SITE_URL } from "@/lib/site";
import {
  excerptFromMarkdown,
  renderArticleHtml,
  renderArticleMarkdown,
} from "@/lib/markdown";

// Articles published after the last deploy still resolve — no rebuild needed.
export const dynamic = "force-dynamic";

export async function generateMetadata(
  { params }: PageProps<"/blog/[slug]">,
): Promise<Metadata> {
  const { slug } = await params;
  const path = `/blog/${slug}`;
  const page = await getPublishedPageByPath(path);
  if (!page) return { title: "Not found | Exchange Four Agency" };

  const title = page.title ?? slug;

  /* `meta_title` drives the <title> tag only — the <h1> below keeps reading
     `title`, because the two have different jobs: a heading can run long, a
     search result is cut off around 60 characters. Falls back to `title` so an
     article without one (which is all of them until the column is backfilled)
     never renders an empty <title>.

     No " | Exchange Four Agency" suffix here, unlike every other route on the
     site. That is the content pipeline's decision: appending 23 characters to a
     60-character budget left too little for an article headline, and they own
     this copy. It means the whole 60 belongs to whatever they write — and that
     the length of a blog <title> is now entirely their side's to control, since
     nothing here pads it. */
  const metaTitle = page.meta_title?.trim() || title;

  /* Canonical comes from `path` (the authoritative column) plus metadataBase,
     never from the stored `url`. A host baked into stored data does not survive
     a domain change — that is what previously pointed every article's canonical
     at a 404. */
  const canonicalPath = page.path ?? path;

  /* This was `page.target_keyword`, which put a bare search phrase where the
     summary goes — on the search result and on every shared link. The pipeline
     has no description column yet, so until it does we take the article's own
     opening lines, which is what a description is meant to be. */
  const description =
    page.meta_description?.trim() ||
    (page.body_markdown ? excerptFromMarkdown(page.body_markdown) : null) ||
    undefined;

  return {
    title: metaTitle,
    description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      /* Social cards are not truncated the way search results are, so these
         keep the full editorial title rather than the shortened search one. */
      title,
      description,
      type: "article",
      url: canonicalPath,
      images: page.featured_image_url ? [page.featured_image_url] : undefined,
    },
  };
}

function formatDate(value: string | null) {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? null
    : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

/** Schema.org wants ISO 8601. Returns null rather than an "Invalid Date". */
function isoDate(value: string | null) {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

/** Consumed off-page, so every URL has to be absolute. */
function absolute(url: string | null) {
  if (!url) return null;
  return /^https?:\/\//i.test(url) ? url : new URL(url, SITE_URL).toString();
}

/**
 * `Article` structured data, derived entirely from the row.
 *
 * Built per request rather than baked in, because articles are published daily
 * by an automated pipeline — anything hardcoded here would be wrong by the next
 * morning. Every field degrades to omitted rather than guessed: a missing image
 * or date drops the property instead of emitting a placeholder, since invalid
 * structured data is worse than absent structured data.
 *
 * `author` is the organisation. `pages` carries no author column, and Google
 * requires the field, so attributing it to the company is both true and valid —
 * add a real byline here the moment the pipeline provides one.
 */
function articleSchema(page: {
  title: string | null;
  path: string | null;
  featured_image_url: string | null;
  created_at: string | null;
  last_published: string | null;
  last_modified?: string | null;
}, slug: string, description: string | null) {
  const url = absolute(page.path ?? `/blog/${slug}`);
  const image = absolute(page.featured_image_url);
  const published = isoDate(page.last_published) ?? isoDate(page.created_at);
  const modified = isoDate(page.last_modified ?? null) ?? published;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    /* Google truncates headline around 110 characters. Left intact rather than
       cut, so a long one is visibly a content problem instead of a silent one. */
    headline: page.title ?? slug,
    ...(description ? { description } : {}),
    ...(url ? { url, mainEntityOfPage: { "@type": "WebPage", "@id": url } } : {}),
    ...(image ? { image: [image] } : {}),
    ...(published ? { datePublished: published } : {}),
    ...(modified ? { dateModified: modified } : {}),
    author: { "@type": "Organization", name: "Exchange Four Agency", url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: "Exchange Four Agency",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/eflogo.png`, width: 784, height: 274 },
    },
  };
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const page = await getPublishedPageByPath(`/blog/${slug}`);

  if (!page) notFound();

  const date = formatDate(page.last_published ?? page.created_at);

  /* Same derivation as generateMetadata's description, so the schema and the
     meta tag describe the article identically. */
  const description =
    page.meta_description?.trim() ||
    (page.body_markdown ? excerptFromMarkdown(page.body_markdown) : null) ||
    null;

  /* Markdown first. `body_html` is the same article passed through the
     pipeline's own converter, which drops tables and horizontal rules and
     flattens lists — see lib/markdown for detail. It stays as a fallback so a
     row without markdown still renders. */
  const imageSources = new Set<string>();
  const bodyHtml = page.body_markdown
    ? await renderArticleMarkdown(page.body_markdown, imageSources)
    : page.body_html
      ? renderArticleHtml(page.body_html, imageSources)
      : null;

  return (
    <>
      <div className="px-5 py-24 sm:px-8 lg:px-16 lg:py-32">
        <div className="mx-auto w-full max-w-[46rem]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/blog"
              className="text-[0.75rem] tracking-[0.16em] uppercase text-accent transition-opacity hover:opacity-70"
            >
              ← Insights
            </Link>
            {date && <time className="text-sm text-text-muted">{date}</time>}
          </div>
          <main>
            <article className="mt-8">
              <h1 className="heading-style-h2 wrap-anywhere">{page.title ?? slug}</h1>
              {page.featured_image_url && !imageSources.has(page.featured_image_url) && (
                /* Deliberately a plain <img>: these URLs come from the content
                   pipeline at runtime, so they are not in next.config's remote
                   image allowlist and next/image would reject them. */
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={page.featured_image_url}
                  alt={page.archive?.alt ?? ""}
                  width={page.archive ? 1200 : undefined}
                  height={page.archive ? 630 : undefined}
                  className="mt-10 block h-auto w-full"
                  loading="eager"
                />
              )}

              <div className="mt-12 h-px w-full bg-line/30" />

              {bodyHtml ? (
                <div
                  className="article-body blog-body mt-12"
                  // Both paths pass through the article sanitizer.
                  dangerouslySetInnerHTML={{ __html: bodyHtml }}
                />
              ) : (
                <p className="mt-12 text-text-muted">
                  This article has no body content yet.
                </p>
              )}
              {page.archive && bodyHtml && !bodyHtml.includes('href="/' + page.archive.offer + '"') && (
                <div className="blog-body mt-10 border-t border-line/30 pt-6">
                  <p><a href={"/" + page.archive.offer}>{
                    page.archive.offer === "ai-automation" ? "See how a custom workflow works" :
                    page.archive.offer === "website-audit" ? "Get my free website audit" :
                    page.archive.offer === "seo-audit" ? "Get my free SEO and AI search audit" :
                    "See the 90-day Growth Plan"
                  }</a></p>
                </div>
              )}
            </article>
          </main>
        </div>
      </div>
      <script
        type="application/ld+json"
        // Local object built from the row; `<` escaped so no future body copy
        // or title can close the tag early.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema(page, slug, description)).replace(/</g, "\\u003c"),
        }}
      />
      <Footer />
    </>
  );
}
