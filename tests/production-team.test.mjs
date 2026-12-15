import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";

test("leadership cards retain production titles and portraits", () => {
  const content = readFileSync(new URL("../src/lib/content.ts", import.meta.url), "utf8");
  for (const [name, role] of [["Devin Angus","Co-Founder"],["Avi Vatsa","Co-Founder & CEO"],["Ryan Bester","Key Accounts Manager"]]) {
    const image = "/team/" + name.toLowerCase().replace(" ", "-") + ".webp";
    assert.ok(content.includes(`name: "${name}", title: "${role}", image: "${image}"`));
    const file = readFileSync(new URL("../public" + image, import.meta.url));
    assert.equal(file.toString("ascii",8,12), "WEBP");
  }
});
