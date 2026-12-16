import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = (path) =>
  readFileSync(new URL("../src/" + path, import.meta.url), "utf8");
const page = source("app/page.tsx");
const sections = source("components/home/HomeSections.tsx");

test("home shows the approved headline, two actions and two free audits", () => {
  for (const text of [
    "Your On-Demand",
    "Revenue Engine",
    "Learn More",
    "Get Your 90-Day Growth Plan",
    "SEO &amp; AI Search Audit",
    "Website Audit",
  ]) {
    assert.ok(sections.includes(text), "Missing " + text);
  }
  assert.doesNotMatch(
    sections,
    /data-beat|AI marketing &amp; automation agency|US only/i,
  );
});

test("both free audit cards link directly to their forms without opening dialogs", () => {
  const offers = sections.split('id="offers">')[1].split("</div>")[0];
  const links = [...offers.matchAll(/<(Link|a)\b([^>]*)>([\s\S]*?)<\/\1>/g)];
  assert.equal(links.length, 2);
  // The website audit proxy serves an HTML document, not a Next page.
  assert.equal(links[1][1], "a");
  const expected = [
    ["/seo-audit", "SEO &amp; AI Search Audit"],
    ["/website-audit", "Website Audit"],
  ];
  for (const [index, [, , attrs, content]] of links.entries()) {
    const [path, label] = expected[index];
    assert.ok(attrs.includes('href="' + path + '"'));
    assert.ok(attrs.includes('className="entry app"'));
    assert.ok(content.includes(label) && content.includes("Start audit"));
  }
  assert.doesNotMatch(offers, /<button|aria-haspopup|data-entry|target=|Preview audit/);
});

test("the Growth Plan opens its standalone sales page directly in the same tab", () => {
  const link = sections.match(/<a\b([^>]*)>\s*Get Your 90-Day Growth Plan/);
  assert.ok(link, "Growth Plan needs a native link");
  assert.match(link[1], /\bhref="\/growth-plan"/);
  assert.doesNotMatch(link[1], /aria-haspopup|target=|onClick/);
  assert.ok(!sections.includes("data-growth-plan"));
  assert.ok(!source("components/home/HomeInteractions.js").includes("data-growth-plan"));
});

test("each homepage jump has one target and the service demo has three steps", () => {
  const ids = [...sections.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  const destinations = [...sections.matchAll(/data-go="([^"]+)"/g)].map(
    (m) => m[1],
  );
  const shortcuts = source("lib/homeNavigation.ts");
  assert.ok(sections.includes("HOME_SHORTCUTS.map"));
  for (const match of shortcuts.matchAll(/\{ id: "([^"]+)"/g)) destinations.push(match[1]);
  for (const id of ["services", "journey", "industries", "software", "results"])
    assert.ok(destinations.includes(id), id);
  for (const id of destinations)
    assert.equal(ids.filter((value) => value === id).length, 1, id);
  assert.equal([...sections.matchAll(/data-track="\d"/g)].length, 3);
});

test("the shared footer, original animation and all three legal destinations stay in place", () => {
  for (const name of ["HomeAnimation", "CircleOverlay", "Footer"]) {
    assert.equal(page.split("<" + name + " />").length, 2);
  }
  const footer = source("components/Footer.tsx");
  for (const slug of [
    "terms-and-conditions",
    "privacy-policy",
    "cookie-policy",
  ]) {
    assert.ok(footer.includes("/legals/" + slug));
  }
  assert.ok(sections.includes("brand_carousel_trigger"));
});

test("footer navigation resets the GSAP scroll cache before remeasuring the destination", () => {
  const driver = source("lib/gsap.ts");
  const sync = driver.indexOf("ScrollTrigger.getScrollFunc(window)(");
  assert.ok(sync >= 0, "Sync the new viewport position with GSAP");
  assert.ok(sync < driver.indexOf("ScrollTrigger.refresh()"));
});

test("the original site menu stays available alongside the homepage shortcuts", () => {
  const navbar = source("components/Navbar.tsx");
  const style = source("components/home/home.css");
  assert.match(source("app/layout.tsx"), /<Navbar \/>/);
  assert.doesNotMatch(style, /\.navbar_component\s*\{[^}]*display:\s*none/);
  // The menu icon also uses Tailwind's block utility. Page section padding
  // must apply only to elements inside the homepage content.
  assert.doesNotMatch(style, /:where\(body:has\(#exchange-home\)\) \.block\b/);
  assert.doesNotMatch(sections, /id="menu"/);
  const routes = [...navbar.matchAll(/\{ href: "([^"]+)", label:/g)].map((m) => m[1]);
  assert.deepEqual(routes, ["/", "/about", "/services", "/case-studies", "/blog", "/contact"]);
  assert.ok(navbar.includes("SERVICE_LINKS.map"));
  assert.match(navbar, /<details className="service-branch">[\s\S]*?<summary>Services<\/summary>[\s\S]*?href="\/services"/);
  assert.ok(navbar.includes("HOME_SHORTCUTS.map"));
  assert.ok(navbar.includes("mailto:avi@exchangefour.com"));
});
