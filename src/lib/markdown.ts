import { Marked } from "marked";
import sanitizeHtml from "sanitize-html";

/**
 * Renders article bodies from Supabase.
 *
 * We read `body_markdown`, not `body_html`. The content pipeline populates both,
 * but its markdown->HTML step loses content: every pipe table is dropped (7 of
 * 14 articles at the time of writing, including cost tables that carry the
 * substance of the piece), `---` arrives as a literal `<p>---</p>` (12 of 14),
 * and multi-line list blocks collapse into a single paragraph. The markdown
 * column is clean in every article checked, so rendering it here fixes the
 * existing articles without anyone republishing, and makes us independent of
 * that converter going forward.
 *
 * GFM is required, not optional: tables, task lists and strikethrough all come
 * from it.
 */
const marked = new Marked({ gfm: true, breaks: false });

/**
 * Allowlist for everything injected via dangerouslySetInnerHTML.
 *
 * Marked passes through raw HTML, including the publisher’s reviewed article
 * fragments. Keep only GFM markup, semantic figures and table structure.
 * The route supplies the page title, so any remaining h1 becomes a section.
 */
const SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: [
    "p", "br", "hr",
    "strong", "em", "del", "code", "pre", "blockquote",
    "h2", "h3", "h4", "h5", "h6",
    "ul", "ol", "li", "input",
    "a", "figure", "img", "figcaption",
    "table", "caption", "thead", "tbody", "tr", "th", "td",
  ],
  transformTags: { h1: "h2" },
  allowedAttributes: {
    a: ["href", "title"],
    img: ["src", "alt", "title", "width", "height"],
    ol: ["start"],
    th: ["align", "colspan", "rowspan", { name: "scope", values: ["row", "col"] }],
    td: ["align", "colspan", "rowspan"],
    input: ["type", "checked", "disabled"],
    code: ["class"],
    pre: ["class"],
  },
  // Only the language hint marked puts on fenced code — not arbitrary classes,
  // which could otherwise borrow the site's own styling to fake UI.
  allowedClasses: { code: [/^language-[\w-]+$/], pre: [/^language-[\w-]+$/] },
  // No `javascript:` or `data:` URLs, and no protocol-relative `//host` links
  // that would silently change origin.
  allowedSchemes: ["http", "https", "mailto"],
  allowedSchemesAppliedToAttributes: ["href", "src"],
  allowProtocolRelative: false,
};

/**
 * Drops a leading level-1 heading.
 *
 * The route renders the title itself, and most articles repeat it as the first
 * line of the body — which produced two <h1> elements per page. Deliberately
 * anchored to the start and to `#` alone: 3 of 14 articles open with bold text
 * or a plain sentence instead, and a blunter rule would eat real content.
 */
function stripLeadingH1(markdown: string): string {
  return markdown.replace(/^\s*#[ \t]+.*(?:\r?\n)+/, "");
}

/**
 * Lets wide tables scroll inside their own box. `body` is `overflow-x: clip`
 * site-wide, so an overflowing table would otherwise be cut off with no way to
 * reach the rest of it.
 *
 * Runs *after* sanitising, on purpose. The wrapper carries a class the site
 * styles, and `div` is not in the allowlist — so article content can never
 * produce one of these itself.
 */
function wrapTables(html: string): string {
  return html
    .replace(/<table/gi, '<div class="table-scroll" tabindex="0" role="region" aria-label="Scrollable table"><table')
    .replace(/<\/table>/gi, "</table></div>");
}

/**
 * First real sentence or two of an article, for `<meta name="description">`.
 *
 * The `pages` table has no description column yet, and the route was falling
 * back to `target_keyword` — so search results and social cards showed a bare
 * search phrase ("fractional cmo cost") where the summary belongs. This is the
 * stopgap: a genuine excerpt reads correctly and is what a crawler expects. It
 * is superseded the moment the content pipeline supplies `meta_description`.
 *
 * Works on the markdown rather than the rendered HTML so it can skip structure
 * (headings, tables, code) instead of trying to unpick it from tags afterwards.
 */
export function excerptFromMarkdown(markdown: string, maxLength = 155): string | null {
  const blocks = paragraphBlocks(stripLeadingH1(markdown));
  // Reviewed HTML fragments have no Markdown prose lines. Read paragraph
  // text after parsing entities, skipping headings, figures and tables.
  if (!blocks.length && /<p[\s>]/i.test(markdown)) {
    sanitizeHtml(markdown, {
      ...SANITIZE_OPTIONS,
      exclusiveFilter({ tag, text }) {
        if (tag === "p" && text.trim() && blocks.length < 8) blocks.push(text.trim());
        return false;
      },
    });
  }

  /* Not simply the first paragraph: four articles open with a byline block
     ("**By Avi Vatsa — CEO, Exchange Four Agency**", an italic author bio, a
     "Last updated" line) before the summary, which produced descriptions that
     said who wrote the piece and nothing about it. Fall back to the first block
     if every candidate is rejected, so an unusual article still gets something
     rather than nothing. */
  const chosen =
    blocks.find((block) => !isEditorialMeta(block) && stripMarkdownInline(block).length >= 60) ??
    blocks[0];

  const text = chosen ? stripMarkdownInline(chosen) : "";
  if (!text) return null;
  if (text.length <= maxLength) return text;

  // Cut on a word boundary so the description never ends mid-word.
  const clipped = text.slice(0, maxLength - 1);
  const lastSpace = clipped.lastIndexOf(" ");
  return `${(lastSpace > 40 ? clipped.slice(0, lastSpace) : clipped).replace(/[,;:.\-–—]$/, "")}…`;
}

/** Prose paragraphs only — headings, rules, tables, lists, quotes and fenced code are skipped. */
function paragraphBlocks(markdown: string, limit = 8): string[] {
  const blocks: string[] = [];
  let current: string[] = [];
  let inFence = false;

  const flush = () => {
    if (current.length) {
      blocks.push(current.join(" "));
      current = [];
    }
  };

  for (const rawLine of markdown.split(/\r?\n/)) {
    if (blocks.length >= limit) break;
    const line = rawLine.trim();

    if (/^(```|~~~)/.test(line)) {
      inFence = !inFence;
      flush();
      continue;
    }
    if (inFence) continue;

    const isStructure =
      !line ||
      /^#{1,6}\s/.test(line) ||
      /^([-*_])\s*(\1\s*){2,}$/.test(line) ||
      line.startsWith("|") ||
      /^!\[/.test(line) ||
      /^(\d+[.)]|[-*+])\s/.test(line) ||
      /^>/.test(line) ||
      /^<[a-z/!]/i.test(line);

    if (isStructure) flush();
    else current.push(line);
  }

  flush();
  return blocks;
}

/**
 * A byline, author bio or "last updated" stamp rather than the article itself.
 *
 * Emphasis is the signal, and the two markers mean different things in this
 * content. A fully *italic* opening block is always editorial furniture — the
 * author bio, the review date. A fully **bold** one is the opposite: several
 * articles lead with a bold summary paragraph, which is the best description on
 * the page and must be kept. So only italics are rejected outright; bold is
 * rejected only when it also reads as a byline.
 *
 * Inner text is required to be free of the same marker, so a paragraph that
 * merely opens and closes on an emphasised phrase is not mistaken for one.
 */
function isEditorialMeta(block: string): boolean {
  const fullyItalic =
    /^\*((?:(?!\*)[\s\S])+)\*$/.test(block) || /^_((?:(?!_)[\s\S])+)_$/.test(block);

  const readsAsByline = /^(by|written by|published|last updated|last reviewed|reviewed)\b/i
    .test(stripMarkdownInline(block));

  return fullyItalic || readsAsByline;
}

/** Inline markdown -> plain text, for anything that has to read as a sentence. */
function stripMarkdownInline(block: string): string {
  return block
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")                  // images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")               // links -> their text
    .replace(/`([^`]*)`/g, "$1")                           // inline code
    .replace(/(\*\*|__|~~)(.*?)\1/g, "$2")                 // bold / strikethrough
    .replace(/(?<!\w)[*_](\S(?:.*?\S)?)[*_](?!\w)/g, "$1") // italics
    .replace(/\\([\\`*_{}[\]()#+\-.!])/g, "$1")            // escaped punctuation
    .replace(/\s+/g, " ")
    .trim();
}

/** Markdown -> sanitised HTML for injection into `.article-body`. */
export async function renderArticleMarkdown(markdown: string, imageSources?: Set<string>): Promise<string> {
  const html = await marked.parse(stripLeadingH1(markdown));
  return renderArticleHtml(html, imageSources);
}

/** Shared by Markdown and the HTML fallback. Collect only surviving image
 * sources so a cover already in the article keeps its position and alt text. */
export function renderArticleHtml(html: string, imageSources?: Set<string>): string {
  const withoutTitle = html.replace(/^\s*<h1\b[^>]*>[\s\S]*?<\/h1>\s*/i, "");
  const clean = sanitizeHtml(withoutTitle, {
    ...SANITIZE_OPTIONS,
    exclusiveFilter({ tag, attribs }) {
      if (tag === "img" && attribs.src) imageSources?.add(attribs.src);
      return false;
    },
  });
  return wrapTables(clean);
}
