const fs = require("node:fs"),
  assert = require("node:assert/strict"),
  ts = require("typescript");
const source = fs.readFileSync("src/app/api/growth-plan/route.ts", "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022,
  },
});
const started = [],
  saved = [],
  mailed = [];
let fail = true;
const handlers = {};
process.env.GHL_API_KEY = "local-test";
let cookie = "";
function load(id) {
  if (id === "@/lib/ghl")
    return {
      saveGrowthLead: async (contact) => started.push(contact),
      saveGrowthBrief: async ({ email }, body) => saved.push({ email, body }),
    };
  if (id === "@/lib/mailer")
    return {
      notifyGrowthBrief: async (email, body) => {
        if (fail) throw Error();
        mailed.push({ email, body });
      },
    };
  return require(id);
}
new Function("exports", "require", outputText)(handlers, load);
const brief = {
  email: "owner@example.org",
  contact: "Sample Owner",
  website: "example.org",
  offer: "Kitchen renovations",
  market: "Austin, TX",
  goal: "6 clients",
  notes: "Residential only",
};
const send = async (data, origin = "https://www.exchangefour.com") => {
  const body = JSON.stringify(data);
  const res = await handlers.POST(
    new Request("https://www.exchangefour.com/api/growth-plan", {
      method: "POST",
      headers: {
        cookie,
        origin,
        "content-type": "application/json",
        "content-length": String(Buffer.byteLength(body)),
      },
      body,
    }),
  );
  const value = res.headers.get("set-cookie");
  if (value) cookie = value.split(";")[0];
  return res.status;
};
(async () => {
  assert.equal(await send(brief, "https://example.net"), 403);
  for (const k of ["contact", "email", "website", "offer", "market", "goal"])
    assert.equal(await send({ ...brief, [k]: "" }), 400);
  const lead = {
    stage: "start",
    email: brief.email,
    contact: brief.contact,
    website: brief.website,
  };
  assert.equal(await send({ ...lead, email: "bad" }), 400);
  assert.equal(await send(lead), 200);
  assert.equal(await send(lead), 200);
  assert.equal(started.length, 1);
  assert.equal(started[0].email, brief.email);
  assert.equal(mailed.length, 0);
  assert.equal(saved.length, 0);
  assert.equal(await send(brief), 503);
  new Function("exports", "require", outputText)(handlers, load);
  fail = false;
  assert.equal(await send(brief), 200);
  assert.equal(await send(brief), 200);
  assert.equal(saved.length, 1);
  assert.equal(mailed.length, 1);
  for (const val of Object.values(brief))
    for (const list of [saved, mailed]) assert(list[0].body.includes(val));
  console.log(
    "PASS validation, CRM note, notification retry and duplicate protection",
  );
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
