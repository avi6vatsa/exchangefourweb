import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

// Render the server components with local rows. Keep Next links, Marked and
// sanitize-html real, without booting a server or reading Supabase.
const require = createRequire(import.meta.url);
function load(path, imports = {}) {
  const source = readFileSync(new URL("../src/" + path, import.meta.url), "utf8");
  const js = ts.transpile(source, {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022,
    jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true,
  }, path);
  const exports = {};
  new Function("exports", "require", js)(exports, (id) => imports[id] ?? require(id));
  return exports;
}
const pageImports = {
  "@/lib/supabase": {},
  "@/lib/site": { SITE_URL: "https://www.exchangefour.com" },
  "./archive.json": JSON.parse(readFileSync(new URL("../src/lib/archive.json", import.meta.url))),
};
const markdown = load("lib/markdown.ts");
const row = {
  title: "Two bids", path: "/blog/bids", url: null, status: "published",
  featured_image_url: "https://www.exchangefour.com/images/bid.png?a=1&b=2",
  target_keyword: null, last_published: null, created_at: null, body_html: null,
  body_markdown: [
    "<p>Compare <strong>time &amp; costs</strong> before deciding which bid to accept for your new site.</p>",
    '<figure><img alt="Bid totals" width="1800" height="945" src="https://www.exchangefour.com/images/bid.png?a=1&amp;b=2"><figcaption>Sample only</figcaption></figure>',
    '<table><thead><tr><th scope="col">Bid</th></tr></thead><tbody><tr><th scope="row">A</th></tr></tbody></table>',
    '<p><a href="https://www.exchangefour.com/website-audit">Get my audit</a></p>',
  ].join("\n\n"),
};

function routes(page) {
  const imports = {
    "@/components/Footer": () => null,
    "@/lib/site": { SITE_URL: "https://www.exchangefour.com" },
    "@/lib/markdown": markdown,
    "@/lib/pages": {
      ...load("lib/pages.ts", pageImports),
      getPublishedPageByPath: async () => page,
      listPublishedPages: async () => [page],
    },
  };
  return {
    article: load("app/blog/[slug]/page.tsx", imports),
    index: load("app/blog/page.tsx", imports),
  };
}
const props = { params: Promise.resolve({ slug: "bids" }) };

test("reviewed HTML retains figures, scoped headers and the audit link through Marked", async () => {
  const body = await markdown.renderArticleMarkdown(row.body_markdown);
  assert.match(body, /<figure><img alt="Bid totals"[^>]*><figcaption>Sample only<\/figcaption><\/figure>/);
  assert.match(body, /<div class="table-scroll"[^>]*><table>/);
  assert.match(body, /<div class="table-scroll"[^>]*tabindex="0"/);
  assert.match(body, /<th scope="col">Bid/);
  assert.match(body, /<th scope="row">A/);
  assert.match(body, /<a href="https:\/\/www.exchangefour.com\/website-audit">Get my audit<\/a>/);
});

test("article uses the in-body cover once, preserving alt text and query parameters", async () => {
  const { article } = routes(row);
  const html = renderToStaticMarkup(await article.default(props));
  assert.equal(html.match(/<img\b/g)?.length, 1);
  assert.match(html, /alt="Bid totals"/);
  assert.match(html, /width="1800" height="945"/);
});

test("index shows a linked cover even when the article only contains text", async () => {
  const { index } = routes({ ...row, body_markdown: "Text only" });
  assert.match(renderToStaticMarkup(await index.default()), /<a [^>]*href="\/blog\/bids"[^>]*>\s*<img [^>]*src="[^"]*bid\.png/);
});

test("article derives a plain description from HTML paragraphs", async () => {
  const metadata = await routes(row).article.generateMetadata(props);
  assert.equal(metadata.description, "Compare time & costs before deciding which bid to accept for your new site.");
});

test("only the route supplies an H1, including with HTML fallback", async () => {
  const body = "<h1>Two bids</h1>\n\n<h1>Costs</h1>";
  for (const source of [{ body_markdown: body }, { body_markdown: null, body_html: body }]) {
    const html = renderToStaticMarkup(await routes({ ...row, ...source }).article.default(props));
    assert.equal(html.match(/<h1\b/g)?.length, 1);
    assert.match(html, /<h2>Costs<\/h2>/);
    assert.match(html, /<img [^>]*src="[^"]*bid\.png/);
  }
});

test("new article tags cannot introduce scripts, unsafe links, styles or arbitrary scopes", async () => {
  const html = await markdown.renderArticleMarkdown(
    '<figure style="color:red"><img src="javascript:bad()" onerror="bad()"><figcaption><script>bad()</script><a href="//example.com">Text</a></figcaption></figure>\n\n<table><tr><th scope="bogus">A</th></tr></table>',
  );
  assert.doesNotMatch(html, /bad|script|onerror|href|style=|scope=/);
  assert.match(html, /Text/);
});

test("legacy Markdown keeps its summary, aligned table, checkbox and rule", async () => {
  const body = "# Title\n\nThe summary.\n\n| Cost |\n| ---: |\n| $10 |\n\n- [x] Reviewed\n\n---";
  const html = await markdown.renderArticleMarkdown(body);
  assert.equal(markdown.excerptFromMarkdown(body), "The summary.");
  assert.doesNotMatch(html, /Title/);
  assert.match(html, /<td align="right">\$10/);
  assert.match(html, /<input [^>]*type="checkbox"/);
  assert.match(html, /<hr/);
});

test("schema uses the publication date and the actual last revision", async () => {
  const page = { ...row, created_at: "2026-12-01T00:00:00Z",
    last_published: "2026-12-12T00:00:00Z", last_modified: "2026-12-19T00:00:00Z" };
  const html = renderToStaticMarkup(await routes(page).article.default(props));
  assert.match(html, /"datePublished":"2026-12-12T00:00:00.000Z"/);
  assert.match(html, /"dateModified":"2026-12-19T00:00:00.000Z"/);
});

test("full-page readback separates navigation, date and footer from the reviewed article", async () => {
  const post = routes({ ...row, last_published: "2026-01-05T10:00:00Z", target_keyword: "bids" });
  const html = renderToStaticMarkup(await post.article.default(props));
  const region = html.match(/<main[^>]*>([\s\S]+?)<\/main>/)?.[1];
  assert.ok(region);
  assert.match(region, /<article[^>]*>.*<h1/s);
  assert.doesNotMatch(region, /Insights|<footer|January|aria-hidden/);
  assert.match(html, /January/);
  const shell = (parts) => load("components/PageRegion.tsx", {
    "next/navigation": { useSelectedLayoutSegments: () => parts },
  }).default;
  assert.match(renderToStaticMarkup(shell(["blog","bids"])({children:"test"})), /^<div/);
  for (const path of [[], ["blog"], ["services", "marketing"]]) {
    assert.match(renderToStaticMarkup(shell(path)({children:"test"})), /^<main/);
  }
});

test("the automation offer uses the same final CTA as the audits", () => {
  const css = readFileSync(new URL("../src/app/prose.css", import.meta.url), "utf8");
  assert.match(css, /p:last-child > a:only-child:is\([^)]*www\.exchangefour\.com\/ai-automation"[^)]*"\/ai-automation"/);
});

test("only archived articles without a CMS cover receive a field question and matching resource", async () => {
  const cards = JSON.parse(readFileSync(new URL("../src/lib/archive.json", import.meta.url)));
  assert.equal(Object.keys(cards).length, 130);
  const pages = load("lib/pages.ts", pageImports);
  for (const [path,card] of Object.entries(cards)) {
    const old={...row,path,featured_image_url:null,body_markdown:"Existing copy."};
    assert.equal(pages.withArchiveCard({...old,featured_image_url:row.featured_image_url}).featured_image_url,row.featured_image_url);
    const page=pages.withArchiveCard(old);
    const {article}=routes(page);
    const meta=await article.generateMetadata(props);
    const html=renderToStaticMarkup(await article.default(props));
    assert.equal(meta.openGraph.images[0],page.featured_image_url);
    assert.ok(html.includes('"image":["'+page.featured_image_url+'"]'));
    assert.ok(html.includes('src="'+page.featured_image_url+'"'));
    assert.ok(html.includes('href="/'+card.offer+'"'));
    assert.ok(html.includes("Existing copy."));
    assert.ok(readFileSync(new URL("../public/images/"+card.file, import.meta.url)).length>10000);
  }
  for(const path of ['/blog/website-redesign-cost','/blog/how-to-get-cited-by-chatgpt','/blog/new']){
    assert.equal(pages.withArchiveCard({path}).archive,undefined);
  }
});
