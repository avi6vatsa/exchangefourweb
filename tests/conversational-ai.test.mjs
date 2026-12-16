import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const paths = ["/ai-marketing", "/ai-automation", "/conversational-ai"];

test("all service documents are traced, indexable in production and in the sitemap", () => {
  for (const path of [...paths, "/services"]) {
    assert.ok(read("src/app/sitemap.ts").includes('"' + path + '"'), path);
    assert.ok(read("next.config.ts").includes('"./src/app' + path + '/page.html"'), path);
    const route = read("src/app" + path + "/route.ts");
    assert.ok(route.includes('new URL("' + path + '", SITE_URL)'));
    for (const marker of ["ALLOW_INDEXING", "X-Robots-Tag", "GA_MEASUREMENT_ID", "text/html"]) {
      assert.ok(route.includes(marker), marker);
    }
  }
});

test("the approved example has four stages, both endings and a no-script explanation", () => {
  const doc = read("src/app/conversational-ai/page.html");
  assert.match(doc, /rel="canonical"/);
  assert.doesNotMatch(doc, /127\.0\.0\.1|localhost|noindex|data:font|file:\/\/|dmchamp/i);
  assert.equal(doc.match(/<h1>/g)?.length, 1);
  assert.match(doc, /Your next sale .*is in your inbox\./);
  assert.equal(doc.match(/class="circle_orbit_container"/g)?.length, 2);
  assert.equal(doc.match(/data-step="/g)?.length, 4);
  assert.equal(doc.match(/href="\/growth-plan"/g)?.length, 2);
  assert.match(doc, /<noscript><p class="demoheading">[^<]*checkout[^<]*test ride/i);
  for (const path of [
    "seo-audit",
    "website-audit",
    "contact",
    "services",
    "legals/terms-and-conditions",
    "legals/cookie-policy",
    "legals/privacy-policy",
  ]) {
    assert.ok(doc.includes('href="/' + path + '"'), path);
  }
  for (const [, id] of doc.matchAll(/href="#([^"]+)"/g))
    assert.ok(doc.includes('id="' + id + '"'), id);
  for (const [, path] of doc.matchAll(/(?:src|href)="(\/brand\/[^"]+)"/g))
    assert.ok(read("public" + path).length, path);
  const js = read("public/brand/conversational-ai.js");
  for (const text of ["chooseBuy", "chooseRide", "Order confirmed", "Test ride booked"])
    assert.ok(js.includes(text), text);
});

test("the shared Services list works in the burger, desktop dropdown and overview", async () => {
  const { SERVICE_LINKS, serviceLinksHtml } = await import("../src/lib/serviceLinks.ts");
  assert.deepEqual(
    SERVICE_LINKS.map(({ href }) => href),
    paths,
  );
  for (const path of [...paths, "/services"]) {
    const html = read("src/app" + path + "/page.html").replaceAll(
      "@@serviceLinks@@",
      serviceLinksHtml(path),
    );
    for (const region of [
      html.match(/<div id="service-dropdown"[\s\S]*?<\/div>/)?.[0],
      html.match(/<details class="service-branch">[\s\S]*?<\/details>/)?.[0],
    ]) {
      assert.ok(region, path);
      const overview = path === "/services" ? "#results" : "/services";
      for (const link of [...paths, overview])
        assert.equal(region.split('href="' + link + '"').length, 2, link);
      const current = path === "/services" ? overview : path;
      assert.ok(region.includes('href="' + current + '" aria-current="page"'));
      assert.equal(region.match(/aria-current="page"/g)?.length, 1);
    }
    assert.ok(read("src/app" + path + "/route.ts").includes("serviceLinksHtml("));
  }
  assert.match(read("src/components/Navbar.tsx"), /<summary>Services<\/summary>/);
  assert.match(read("src/components/home/HomeSections.tsx"), /popoverTarget="service-dropdown"/);
});
