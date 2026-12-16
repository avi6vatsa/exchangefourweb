const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const ts = require("typescript");
const forms = {
  seo: {
    website: "example.org",
    business_name: "Audit business",
    market: "online",
    email: "lead@example.org",
    offer: "Coffee",
    customer: "Shops",
    started_at: 1,
  },
  website: {
    website: "https://example.org",
    email: "lead@example.org",
    goal: "More enquiries",
    audience: "Shops",
    name: "Test Visitor",
  },
};
function harness({
  status = "queued",
  http = 202,
  existing = false,
  fail = false,
} = {}) {
  const tasks = [],
    crm = [],
    upstream = [];
  const env = {
    GHL_API_KEY: "test",
    GHL_LOCATION_ID: "location",
    GHL_PIPELINE_ID: "pipeline",
    GHL_STAGE_ID: "new",
    SEO_AUDIT_SERVICE_KEY: "local",
    SEO_AUDIT_SERVICE_URL: "https://seo.test",
    WEBSITE_AUDIT_TOKEN: "audit",
    WEBSITE_AUDIT_URL: "https://website.test",
  };
  const fetch = async (url, init) => {
    const { hostname, pathname } = new URL(url);
    const data = init.body ? JSON.parse(init.body) : {};
    if (hostname === "seo.test" || hostname === "website.test") {
      upstream.push(hostname);
      return hostname === "seo.test"
        ? Response.json({ status })
        : Response.json(
            { key: "private-report-key", status: "pending" },
            { status: http },
          );
    }
    assert.equal(hostname, "services.leadconnectorhq.com");
    crm.push({ path: pathname, data });
    if (pathname === "/contacts/upsert")
      return Response.json({
        new: !existing,
        contact: {
          id: "id1",
          ...(existing
            ? { firstName: "Original", website: "https://original.org" }
            : {}),
        },
      });
    if (pathname.endsWith("/notes"))
      return Response.json({ note: { id: "note1" } });
    if (pathname.endsWith("/search"))
      return Response.json({ opportunities: existing ? [{ id: "opp1" }] : [] });
    if (pathname === "/opportunities/")
      return Response.json({ opportunity: { id: "opp2" } });
    if (pathname.endsWith("/tags") && fail) {
      fail = false;
      return Response.json({}, { status: 503 });
    }
    return Response.json({ success: true });
  };
  const imports = { "next/server": { after: (fn) => tasks.push(fn) } };
  function load(file) {
    const out = {};
    const code = ts.transpileModule(
      readFileSync("src/" + file + ".ts", "utf8"),
      {
        compilerOptions: {
          module: ts.ModuleKind.CommonJS,
          target: ts.ScriptTarget.ES2022,
        },
      },
    ).outputText;
    new Function("exports", "require", "fetch", "process", "setTimeout", code)(
      out,
      (k) => imports[k] ?? require(k),
      fetch,
      { env },
      (fn) => fn(),
    );
    return out;
  }
  imports["@/lib/ghl"] = load("lib/ghl");
  imports["@/lib/seo-audit/schema"] = load("lib/seo-audit/schema");
  imports["@/lib/audit-leads"] = load("lib/audit-leads");
  const routes = {
    seo: load("app/api/seo-audit/route"),
    website: load("app/website-audit/[[...path]]/route"),
  };
  const send = async (kind, extra = {}) => {
    const body = JSON.stringify({ ...forms[kind], ...extra });
    const path = kind === "seo" ? "/api/seo-audit" : "/website-audit/start";
    const request = new Request("http://localhost" + path, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        host: "localhost",
        origin: "http://localhost",
        "content-length": String(Buffer.byteLength(body)),
      },
      body,
    });
    request.nextUrl = new URL(request.url);
    const response = await routes[kind].POST(request);
    for (const fn of tasks.splice(0)) await fn();
    return response;
  };
  const calls = (path) =>
    crm.filter((row) => row.path.endsWith(path)).map((row) => row.data);
  return { calls, send, upstream, crm };
}
test("Accepted audits save separate notes and tags on a single GHL lead, without report keys", async () => {
  const h = harness({ fail: true });
  assert.equal((await h.send("seo")).status, 200);
  assert.equal((await h.send("website")).status, 202);
  assert.equal(h.calls("/notes").length, 2);
  assert.equal(h.calls("/opportunities/").length, 1);
  assert.equal(h.calls("/upsert")[0].email, forms.seo.email);
  assert.ok(!h.calls("/id1")[0].firstName);
  assert.equal(h.calls("/id1")[0].website, "https://example.org/");
  assert.match(h.calls("/notes")[0].body, /SEO.*Coffee/s);
  assert.match(h.calls("/notes")[1].body, /Website Audit.*More enquiries/s);
  assert.ok(h.calls("/tags").some((x) => x.tags.includes("website-audit")));
  assert.ok(h.calls("/tags").some((x) => x.tags.includes("seo-audit")));
  assert.ok(!JSON.stringify(h.crm).includes("private-report-key"));
});
test("Existing profiles and opportunities survive a non-US audit request", async () => {
  const h = harness({ existing: true, status: "non_us" });
  await h.send("seo");
  assert.equal(h.calls("/notes").length, 1);
  assert.equal(h.calls("/id1").length, 0);
  assert.equal(h.calls("/opportunities/").length, 0);
});
test("No new CRM work for bots, rejected requests, simulator addresses, duplicates or rate limits", async () => {
  for (const status of ["duplicate", "rate_limited"]) {
    const h = harness({ status, http: 429 });
    await h.send("seo");
    await h.send("website");
    assert.deepEqual(h.crm, []);
  }
  const h = harness();
  await h.send("seo", { company_site: "bot" });
  await h.send("website", { email: "delivered@resend.dev" });
  assert.deepEqual(h.crm, []);
});
test("The retired address cannot receive an automated audit report", async () => {
  const h = harness();
  for (const kind of ["seo", "website"])
    assert.equal(
      (await h.send(kind, { email: "Dev@ExchangeFour.com" })).status,
      400,
    );
  assert.deepEqual(h.upstream, []);
  assert.deepEqual(h.crm, []);
});
test("Website CRM records only include the public origin", async () => {
  const h = harness();
  await h.send("website", {
    website: "https://example.org/secret-path?token=private#fragment",
  });
  assert.equal(h.calls("/id1")[0].website, "https://example.org/");
  assert.doesNotMatch(
    JSON.stringify(h.crm),
    /secret-path|token=private|#fragment/,
  );
});
