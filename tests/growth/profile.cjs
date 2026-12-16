const fs = require("node:fs"),
  ts = require("typescript"),
  assert = require("node:assert/strict");
const code = ts.transpileModule(fs.readFileSync("src/lib/ghl.ts", "utf8"), {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText;
Object.assign(process.env, {
  GHL_API_KEY: "local",
  GHL_LOCATION_ID: "location",
  GHL_PIPELINE_ID: "pipeline",
  GHL_STAGE_ID: "stage",
});
const api = {},
  calls = [];
let existing = false,
  rejectTag = false;
const tags = new Set(["existing"]);
const started = "Growth Plan Started",
  completed = "Growth Plan Completed";
const localFetch = async (url, opts) => {
  const body = JSON.parse(opts.body);
  calls.push([url, opts.method, body]);
  if (url.endsWith("/tags")) {
    assert.equal(opts.method, "POST");
    assert(url.endsWith("/contacts/same/tags"));
    if (rejectTag) return Response.json({ success: false });
    body.tags.forEach((t) => tags.add(t));
    return Response.json({
      success: true,
      tags: [...tags].map((t) => t.toLowerCase()),
    });
  }
  assert(!("tags" in body));
  return Response.json({
    contact: {
      id: "same",
      ...(existing
        ? {
            firstName: "Existing",
            lastName: "Customer",
            website: "https://original.example.org",
          }
        : {}),
    },
    new: !existing,
  });
};
new Function("exports", "require", "fetch", code)(api, require, localFetch);
(async () => {
  const lead = {
    contact: "Jordan Lee",
    website: "example.org",
    email: "owner@example.org",
  };
  assert.equal(await api.saveGrowthLead(lead), "same");
  assert.deepEqual(calls[1][2], {
    firstName: "Jordan",
    lastName: "Lee",
    website: "https://example.org",
    source: "Growth Plan",
  });
  assert(calls[2][0].endsWith("/contacts/same/notes"));
  for (const v of Object.values(lead)) assert(calls[2][2].body.includes(v));
  assert.deepEqual([...tags], ["existing", started]);
  existing = true;
  assert.equal(await api.saveGrowthLead(lead), "same");
  assert.equal(await api.saveGrowthBrief(lead, "Full brief"), "same");
  assert.deepEqual([...tags], ["existing", started, completed]);
  assert.equal(calls.filter((c) => c[1] === "PUT").length, 1);
  assert.equal(
    calls.filter((c) => c[0].endsWith("/contacts/same/notes")).length,
    3,
  );
  tags.clear();
  existing = false;
  await api.saveGrowthBrief(
    { ...lead, email: "corrected@example.org" },
    "Corrected brief",
  );
  assert.deepEqual([...tags], [started, completed]);
  assert.equal(calls.at(-4)[2].email, "corrected@example.org");
  assert.equal(calls.at(-3)[2].firstName, "Jordan");
  assert.equal(calls.at(-3)[2].website, "https://example.org");
  tags.clear();
  rejectTag = true;
  await assert.rejects(api.saveGrowthLead(lead));
  await assert.rejects(api.saveGrowthBrief(lead, "Test"));
  const noteCount = () => calls.filter((c) => c[0].endsWith("/notes")).length;
  const beforeRetry = noteCount();
  rejectTag = false;
  await api.saveGrowthLead(lead);
  await api.saveGrowthBrief(lead, "Test");
  assert.equal(noteCount(), beforeRetry);
  assert.deepEqual([...tags], [started, completed]);
  console.log(
    "PASS additive start and completion tags, corrected email, rejected tag handling",
  );
  console.log(
    "PASS contact creation, existing name/website preserved, notes on same record",
  );
})();
