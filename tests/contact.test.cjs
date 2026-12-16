const test = require("node:test");
const assert = require("node:assert/strict");
const ts = require("typescript");
const fs = require("node:fs");

const lead = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  phone: "+44 7700 900123",
  message: "Can you automate quote follow-up?",
  consent: true,
  attribution: {
    utmSource: "search",
    utmCampaign: "test",
    capturedAt: "2026-12-01",
  },
};
function harness({
  existing = false,
  mailDown = false,
  configured = true,
} = {}) {
  const requests = [],
    mail = [],
    failures = new Set();
  const env = configured
    ? {
        GHL_API_KEY: "testing",
        GHL_LOCATION_ID: "loc",
        GHL_PIPELINE_ID: "pipe",
        GHL_STAGE_ID: "new",
      }
    : {};
  const fetch = async (url, init) => {
    const path = new URL(url).pathname;
    const body = init.body && JSON.parse(init.body);
    requests.push({ path, body, method: init.method, url });
    if (failures.has(path)) return Response.json({}, { status: 503 });
    if (path === "/contacts/upsert")
      return Response.json({
        contact: {
          id: "id1",
          ...(existing && {
            firstName: "Original",
            lastName: "Client",
            source: existing === "blank" ? "" : "Referral",
            customFields: [{ id: "campaign", value: "prior" }],
            tags: ["VIP"],
            phone: "+447700900121",
          }),
        },
        new: !existing,
      });
    if (path.endsWith("/notes"))
      return Response.json(
        failures.has("missingId") ? {} : { note: { id: "note1" } },
      );
    if (path === "/opportunities/search")
      return Response.json({ opportunities: existing ? [{ id: "old" }] : [] });
    if (path === "/opportunities/")
      return Response.json({ opportunity: { id: "lead1" } });
    if (path === "/contacts/id1/tags")
      return Response.json({ success: true, tags: ["website-lead"] });
    if (path === "/contacts/id1" && init.method === "PUT")
      return Response.json({ success: true, contact: { id: "id1" } });
    throw Error("Unexpected request " + path);
  };
  function load(file, imports = {}) {
    const code = ts.transpileModule(fs.readFileSync(file, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    }).outputText;
    const mod = {};
    new Function("exports", "require", "fetch", "process", code)(
      mod,
      (key) => imports[key] ?? require(key),
      fetch,
      { env },
    );
    return mod;
  }
  const route = load("src/app/api/contact/route.ts", {
    "@/lib/ghl": load("src/lib/ghl.ts"),
    "@/lib/mailer": {
      getMailConfig: () => ({}),
      sendEnquiryNotification: async (_, m) => {
        if (mailDown) throw Error("Offline");
        mail.push(m);
      },
    },
  });
  const send = async (data = lead) => {
    const r = await route.POST(
      new Request("http://localhost/api/contact", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    );
    return { status: r.status, ...(await r.json()) };
  };
  const calls = (path) => requests.filter((r) => r.path === path);
  return { send, calls, failures, mail, requests };
}
test("A callback request saves the full enquiry, attribution, tag and correct stage even when mail fails", async () => {
  const h = harness({ mailDown: true });
  assert.deepEqual(await h.send(), {
    status: 200,
    ok: true,
    recorded: true,
    notified: false,
  });
  const note = h.calls("/contacts/id1/notes")[0].body.body;
  for (const s of [lead.name, lead.message, lead.phone, "search", "test"])
    assert.ok(note.includes(s), s);
  assert.deepEqual(h.calls("/contacts/id1/tags")[0].body.tags, [
    "website-lead",
  ]);
  const card = h.calls("/opportunities/")[0].body;
  assert.deepEqual(
    [card.contactId, card.pipelineId, card.pipelineStageId],
    ["id1", "pipe", "new"],
  );
  assert.ok(
    h.requests.some(({ body }) =>
      body?.customFields?.some((f) => f.value === "search"),
    ),
  );
});
test("Returning visitors keep their original profile, tags, source and open deal", async () => {
  const h = harness({ existing: true });
  assert.equal((await h.send()).recorded, true);
  assert.deepEqual(h.calls("/contacts/upsert")[0].body, {
    email: lead.email,
    locationId: "loc",
  });
  assert.equal(h.calls("/contacts/id1").length, 0);
  assert.equal(h.calls("/opportunities/").length, 0);
  assert.equal(h.calls("/contacts/id1/notes").length, 1);
  assert.ok(h.mail[0].message.includes(lead.phone));
});
for (const failure of [
  "missing config",
  "/contacts/upsert",
  "/contacts/id1/notes",
  "missingId",
  "/opportunities/",
  "/contacts/id1/tags",
]) {
  test(
    "No confirmation on " + failure + " even with a working mailer",
    async () => {
      const h = harness({ configured: failure !== "missing config" });
      h.failures.add(failure);
      const result = await h.send();
      assert.ok(result.status >= 500);
      assert.equal(result.ok, false);
      assert.equal(result.recorded, false);
      h.failures.clear();
      if (failure !== "missing config") {
        assert.equal((await h.send()).ok, true);
        if (failure === "/opportunities/" || failure.endsWith("/tags"))
          assert.equal(h.calls("/contacts/id1/notes").length, 1);
        assert.equal(
          h.calls("/opportunities/").length,
          failure === "/opportunities/" ? 2 : 1,
        );
      }
    },
  );
}
test("Concurrent duplicate clicks create one note and one card, a different message gets its own note", async () => {
  const h = harness();
  const responses = await Promise.all([h.send(), h.send()]);
  assert.ok(responses.every((x) => x.recorded));
  assert.equal(h.calls("/contacts/id1/notes").length, 1);
  assert.equal(h.calls("/opportunities/").length, 1);
  assert.equal(
    (await h.send({ ...lead, phone: undefined, message: "A second question" }))
      .ok,
    true,
  );
  assert.equal(h.calls("/contacts/id1/notes").length, 2);
  assert.equal(h.calls("/opportunities/").length, 1);
});
test("Consent, malformed phones, honeypot and rate limits prevent writes", async () => {
  const h = harness();
  for (const bad of [
    { consent: false },
    { phone: "bad" },
    { message: " " },
    { email: "broken" },
  ])
    assert.equal((await h.send({ ...lead, ...bad })).status, 400);
  assert.equal((await h.send({ ...lead, company: "spam" })).captured, false);
  assert.equal(h.requests.length, 0);
  for (let n = 0; n < 5; n++)
    assert.equal((await h.send({ ...lead, message: String(n) })).status, 200);
  assert.equal((await h.send()).status, 429);
  assert.equal(h.mail.length, 5);
});

test("Missing source does not imply a returning contact has no first-touch fields", async () => {
  const h = harness({ existing: "blank" });
  assert.equal((await h.send()).ok, true);
  assert.ok(
    h.calls("/contacts/id1").every(({ body }) => !("customFields" in body)),
  );
  assert.ok(
    h.calls("/contacts/id1/notes")[0].body.body.includes("Campaign: test"),
  );
});

test("Identical messages from two different campaigns preserve both enquiries", async () => {
  const h = harness({ existing: true });
  await h.send();
  await h.send({
    ...lead,
    attribution: { ...lead.attribution, utmCampaign: "another" },
  });
  assert.equal(h.calls("/contacts/id1/notes").length, 2);
});
test("Direct Services referrals keep their UTM fields without retaining unrelated parameters", () => {
  const store = new Map();
  const window = {
    location: new URL("https://www.exchangefour.com/contact"),
    localStorage: {
      getItem: (key) => store.get(key),
      setItem: (key, val) => store.set(key, val),
    },
  };
  const document = {
    referrer:
      "https://www.exchangefour.com/services?utm_source=ads&utm_campaign=demo&private=omit",
  };
  const out = {};
  const code = ts.transpileModule(
    fs.readFileSync("src/lib/attribution.ts", "utf8"),
    {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    },
  ).outputText;
  new Function("exports", "window", "document", code)(out, window, document);
  out.captureFirstTouch();
  const first = out.readAttribution();
  assert.equal(first.utmSource, "ads");
  assert.equal(first.utmCampaign, "demo");
  assert.equal(first.landingPage, "/services");
  assert.ok(!JSON.stringify(first).includes("private"));
  window.location = new URL(
    "https://www.exchangefour.com/contact?utm_source=other",
  );
  out.captureFirstTouch();
  assert.deepEqual(out.readAttribution(), first);
  store.clear();
  out.captureFirstTouch();
  assert.equal(out.readAttribution().utmSource, "other");
});
