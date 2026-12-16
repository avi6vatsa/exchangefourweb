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
  assert.equal([...sections.matchAll(/data-entry="\d"/g)].length, 3);
  assert.doesNotMatch(
    sections,
    /data-beat|AI marketing &amp; automation agency|US only/i,
  );
});

test("each homepage jump has one target and the service demo has three steps", () => {
  const ids = [...sections.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  const destinations = [...sections.matchAll(/data-go="([^"]+)"/g)].map(
    (m) => m[1],
  );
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
