import { test } from "node:test";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const page = readFileSync("src/app/contact/page.tsx", "utf8");
const form = readFileSync("src/components/ContactForm.tsx", "utf8");

test("Contact page uses the shared service navigation, brand logo, visible form and legal footer", () => {
  for (const marker of [
    "/brand/exchange-four.svg",
    "SERVICE_LINKS",
    "<ContactForm ",
    "<Footer",
    "mailto:avi@exchangefour.com",
    "FAQPage",
  ])
    assert.ok(page.includes(marker), marker);
  assert.doesNotMatch(page, /ContactFormLazy|Eight areas/);
});
test("Form requires confirmed delivery and never bypasses the server with browser mail", () => {
  assert.match(form, /\/api\/contact/);
  assert.match(form, /recorded/);
  assert.doesNotMatch(form, /emailjs/i);
  assert.match(form, /type="tel"/);
  assert.match(form, /429/);
  assert.match(form, /\/legals\/privacy-policy/);
});
