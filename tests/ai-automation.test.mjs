import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { serviceLinksHtml } from "../src/lib/serviceLinks.ts";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");

test("AI Automation is discoverable and ships its standalone page with the production build", () => {
  assert.ok(read("src/app/sitemap.ts").includes('"/ai-automation"'));
  assert.ok(read("next.config.ts").includes('"./src/app/ai-automation/page.html"'));
  assert.ok(read("src/app/ai-marketing/page.html").replaceAll("@@serviceLinks@@", serviceLinksHtml("/ai-marketing")).includes('href="/ai-automation"'));
  const route = read("src/app/ai-automation/route.ts");
  assert.ok(route.includes('new URL("/ai-automation", SITE_URL)'));
  for (const marker of ["ALLOW_INDEXING", "X-Robots-Tag", "GA_MEASUREMENT_ID", "text/html"]) {
    assert.ok(route.includes(marker), marker);
  }
});

test("the automation page keeps the approved workflow, local assets and direct destinations", () => {
  const page = read("src/app/ai-automation/page.html");
  assert.match(page, /rel="canonical"/);
  assert.doesNotMatch(page, /127\.0\.0\.1|localhost|noindex|data:font|file:\/\//);
  assert.equal(page.match(/<h1>/g)?.length, 1);
  assert.ok(page.includes("free from busywork."));
  assert.equal(page.match(/data-step="/g)?.length, 4);
  assert.equal(page.match(/class="circle_orbit_container"/g)?.length, 2);
  assert.equal(page.match(/href="\/growth-plan"/g)?.length, 2);
  for (const path of [
    "ai-marketing",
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
  for (const [, id] of page.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(page.includes('id="' + id + '"'), id);
  }
  for (const [, path] of page.matchAll(/(?:src|href)="(\/brand\/[^"]+)"/g)) {
    assert.ok(read("public" + path).length > 0, path);
  }
});

test("the fallback explains missing details when the interactive example is unavailable", () => {
  const page = read("src/app/ai-automation/page.html");
  const fallback = page.match(/<noscript><p class="demoheading">([^<]*)<\/p><\/noscript>/);
  assert.ok(fallback);
  assert.match(fallback[1], /missing.*quote/i);
});
