import { readFileSync } from "node:fs";
import { join } from "node:path";
import { marked } from "marked";
const load = (name) =>
  readFileSync(join(process.cwd(), "src/app/growth-plan", name), "utf8");
export function render(bookingUrl = process.env.GROWTH_PLAN_BOOKING_URL || "") {
  const calendar = /^https:\/\/(?:api\.leadconnectorhq\.com|link\.msgsndr\.com)\/widget\/bookings?\/[a-zA-Z0-9_-]+$/.test(bookingUrl)
    ? bookingUrl
    : "";
  const source = load("copy.md").split(/\n---\n/),
    md = (s) =>
      marked
        .parse(s.trim())
        .replaceAll(
          '<a href="https://',
          '<a target="_blank" rel="noopener noreferrer" href="https://',
        );
  const section = (i) => md(source[i]);
  const groups = source[3].split("## Knowing")[1].split("### ").slice(1);
  const modules = groups
    .map((g) => {
      const [name, ...rows] = g.split(/\n\*\*(?=\d\d ·)/);
      return (
        '<div class="chapter"><h3>' +
        name.trim() +
        "</h3>" +
        rows
          .map((x) => {
            const [title, ask, ...rest] = x.split("\n");
            const [num, label] = title.replace("**", "").split(" · ");
            return (
              '<details class="module"><summary><span>' +
              num +
              "</span><b>" +
              label +
              "</b><i>" +
              ask.replaceAll("*", "") +
              "</i></summary>" +
              md(rest.join("\n").split("**Show me")[0]) +
              "</details>"
            );
          })
          .join("") +
        "</div>"
      );
    })
    .join("");
  const faq = source[5]
    .split("## Questions")[1]
    .split(/\n\*\*(?=[A-Z])/)
    .slice(1)
    .map((q) => {
      const [label, ...answer] = q.split("**");
      return (
        "<details><summary>" +
        label +
        "</summary>" +
        md(answer.join("")) +
        "</details>"
      );
    })
    .join("");
  const flow = source[5].split("## Questions")[0];
  const price = source[4].split("<!-- price -->");
  const demo = source[1].split('<a id="example"></a>');
  const [intro, ...examples] = demo[1].split("### ");
  const cta =
    '<button class="cta" data-start>Start my Growth Plan <span>↗</span></button>';
  const logo =
    '<img alt="Exchange Four" width="153" height="47" src="data:image/svg+xml;base64,' +
    Buffer.from(load("logo.svg")).toString("base64") +
    '">';
  const parts = {
    nextStep: calendar
      ? `<h1>Choose a time with Avi.</h1>
        <p>In 60 minutes, we’ll review your Growth Plan together and decide what to tackle first. Use the same email you used for your brief.</p>
        <a class="cta" href="${calendar}" target="_blank" rel="noopener noreferrer">Book my consultation <span>↗</span></a>
        <p>No payment has been taken. We’ll email you separately to arrange the $497 payment for your plan and consultation before research begins.</p>`
      : `<h1>Thank you.</h1>
        <p>We’ll review your answers and email you to arrange payment and your consultation. The $497 covers your Growth Plan and one hour with Avi.</p>
        <p>No payment has been taken. You haven’t booked a time yet.</p>
        <a href="/growth-plan" class="cta">Back to the Growth Plan</a>`,
    css: load("page.css"),
    js: load("funnel.js"),
    logo,
    cta,
    pain: md(demo[0]),
    buyerintro: md(intro),
    tests: examples
      .map(
        (x, i) =>
          '<div class="casepart"><small>0' +
          (i + 1) +
          "</small>" +
          md("### " + x.split("**Find the question")[0]) +
          "</div>",
      )
      .join(""),
    service: section(2),
    research: md(source[3].split("## Knowing")[0]),
    modules,
    call: md(price[0]),
    price: md(price[1]),
    flow: md(flow),
    faq,
    close: section(6),
  };
  return load("page.html").replace(/@@(\w+)@@/g, (_, k) => parts[k]);
}
