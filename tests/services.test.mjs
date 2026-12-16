import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const file = (path) => new URL("../" + path, import.meta.url);
const read = (path) => readFileSync(file(path), "utf8");

test("Services ships the approved overview without a competing React route", () => {
  assert.ok(
    !existsSync(file("src/app/services/page.tsx")),
    "old page still owns /services",
  );
  const doc = read("src/app/services/page.html");
  assert.match(
    doc,
    /Win new customers\.\s*<span class="blueword">Keep them coming back\./,
  );
  assert.doesNotMatch(
    doc,
    /localhost|127\.0\.0\.1|noindex|file:\/\/|data:font|data:image/i,
  );
  assert.match(doc, /rel="canonical" href="@@canonical@@"/);
  assert.equal(doc.match(/class="circle_orbit_container"/g)?.length, 2);
  assert.equal(doc.match(/data-step="/g)?.length, 4);
  assert.match(doc, /<noscript><p class="demoheading">/);
  for (const [, id] of doc.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(doc.includes('id="' + id + '"'), id);
  }
  for (const [, asset] of doc.matchAll(/(?:src|href)="(\/brand\/[^"]+)"/g)) {
    assert.ok(existsSync(file("public" + asset)), asset);
  }
  for (const path of [
    "contact",
    "growth-plan",
    "seo-audit",
    "website-audit",
    "legals/privacy-policy",
    "legals/terms-and-conditions",
    "legals/cookie-policy",
  ]) {
    assert.ok(doc.includes('href="/' + path + '"'), path);
  }
  const script = read("public/brand/services.js");
  assert.doesNotMatch(script, /\bfetch\s*\(|sendBeacon|XMLHttpRequest/);
  assert.match(script, /prefers-reduced-motion/);
});

test("the directory exposes all 82 services without requiring JavaScript", () => {
  assert.ok(
    existsSync(file("src/app/services/page.html")),
    "missing Services directory",
  );
  const doc = read("src/app/services/page.html");
  const directory = doc.match(
    /<section [^>]*id="results"[\s\S]*?<\/section>/,
  )?.[0];
  assert.ok(directory);
  const groups = [...directory.matchAll(/<article>([\s\S]*?)<\/article>/g)].map(
    ([, html]) => html,
  );
  assert.deepEqual(
    groups.map((html) => html.match(/<h3>(.*?)<\/h3>/)?.[1]),
    ["Attract", "Engage", "Convert"],
  );
  const services = [...directory.matchAll(/<li>(.*?)<\/li>/g)].map((m) => m[1]);
  assert.equal(services.length, 82);
  assert.equal(new Set(services).size, 82);
  for (const [i, path] of [
    "/ai-marketing",
    "/conversational-ai",
    "/ai-automation",
  ].entries()) {
    assert.equal(groups[i].match(/<details>/g)?.length, 3);
    assert.ok(groups[i].includes('href="' + path + '"'), path);
  }
});

test("links to the standalone Services overview use full navigation", () => {
  assert.match(read("src/components/Navbar.tsx"), /<a\s+href="\/services"/);
  assert.match(
    read("src/components/home/HomeSections.tsx"),
    /<a href="\/services">Services<\/a>/,
  );
});
