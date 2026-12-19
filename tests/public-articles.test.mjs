import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import ts from "typescript";

test("the index, sitemap and article reader only use the Exchange Four published view", async () => {
  const reads = [];
  const mock = {
    from(table) { reads.push(table); return this; },
    select() { return this; }, eq() { return this; }, order() { return this; }, limit() { return this; },
    data: [{path: "/blog/example"}],
  };
  const source = readFileSync(new URL("../src/lib/pages.ts", import.meta.url), "utf8");
  const exports = {};
  const js = ts.transpile(source, { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 });
  runInNewContext(js, { exports, require: id => id === "./archive.json" ? {default: {}} : ({getSupabase: () => mock}) });
  await exports.listPublishedPages();
  await exports.getPublishedPageByPath("/blog/example");
  assert.deepEqual(reads, ["pages_exchangefour", "pages_exchangefour"]);
});
