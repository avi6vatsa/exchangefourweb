import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");

test("AI Marketing is a full document reachable from navigation and the sitemap", () => {
  assert.match(read("src/app/sitemap.ts"), /"\/ai-marketing"/);
  const navbar = read("src/components/Navbar.tsx");
  assert.match(navbar, /link\.href === "\/ai-marketing" \|\| link\.href === "\/ai-automation" \? \(\s*<a\s+href=\{link\.href\}/);
  const route = read("src/app/ai-marketing/route.ts");
  assert.match(route, /ALLOW_INDEXING/);
  assert.match(route, /X-Robots-Tag/);
  assert.match(route, /text\/html/);
});

test("the service page retains the approved campaign, forms, existing pages and policy links", () => {
  const page = read("src/app/ai-marketing/page.html");
  assert.match(page, /rel="canonical"/);
  assert.doesNotMatch(page, /127\.0\.0\.1|localhost|noindex|data:font/);
  assert.equal(page.match(/<h1>/g)?.length, 1);
  assert.equal(page.match(/data-step="/g)?.length, 4);
  assert.equal(page.match(/class="circle_orbit_container"/g)?.length, 2);
  assert.equal(page.match(/href="\/growth-plan"/g)?.length, 3);
  for (const path of [
    "seo-audit",
    "website-audit",
    "services",
    "contact",
    "about",
    "blog",
    "case-studies",
    "legals/privacy-policy",
    "legals/cookie-policy",
    "legals/terms-and-conditions",
  ]) {
    assert.ok(page.includes('href="/' + path + '"'), path);
  }
  for (const id of page.matchAll(/href="#([^"]+)"/g)) {
    if (!id[1].startsWith("i-")) assert.ok(page.includes('id="' + id[1] + '"'), id[1]);
  }
});
