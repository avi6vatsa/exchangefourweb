const test = require("node:test");
const { readFileSync } = require("node:fs");
const assert = require("node:assert/strict");
const ts = require("typescript");
const { outputText } = ts.transpileModule(
  readFileSync("src/lib/mailer.ts", "utf8"),
  {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      esModuleInterop: true,
      target: ts.ScriptTarget.ES2022,
    },
  },
);
const lead = {
  name: "Exchange Four Test",
  email: "form@example.com",
  message: "Test the contact form",
  attribution: null,
};
const config = {
  to: "notifications@example.com",
  user: "site@example.com",
  pass: "local",
  host: "local",
  port: 465,
};
function mail({
  reject = false,
  offline = false,
  provider = true,
  production = false,
  recipient = config.to,
  events = ["delivered", "delivered"],
} = {}) {
  const smtp = [],
    web = [],
    api = {},
    checks = [],
    logs = [];
  const env = {
    NODE_ENV: production ? "production" : "test",
    CONTACT_NOTIFY_TO: recipient,
    ...(provider && {
      RESEND_API_KEY: "test-only",
      GROWTH_EMAIL_FROM: "verified@example.com",
    }),
  };
  const load = (id) =>
    id === "nodemailer"
      ? {
          createTransport: () => ({
            sendMail: async (msg) => {
              smtp.push(msg);
              return { accepted: offline ? [] : [msg.to] };
            },
          }),
        }
      : require(id);
  const fetch = async (url, opts) => {
    if (!opts.body) {
      const index = Number(url.split("/").pop());
      checks.push(index);
      const event = events[index];
      if (event === "denied") return new Response(null, { status: 403 });
      return Response.json({
        last_event: event,
        to: event === "wrong" ? [lead.email] : web[index].data.to,
        text: lead.message,
      });
    }
    web.push({ url, headers: opts.headers, data: JSON.parse(opts.body) });
    const failed = reject === true || reject === web.at(-1).data.to[0];
    return Response.json(
      failed ? { name: "rejected" } : { id: String(web.length - 1) },
      {
        status: failed ? 400 : 200,
      },
    );
  };
  new Function(
    "exports",
    "require",
    "process",
    "fetch",
    "console",
    "setTimeout",
    outputText,
  )(
    api,
    load,
    { env },
    fetch,
    {
      info: (...args) => logs.push(args.join(" ")),
      warn: (...args) => logs.push(args.join(" ")),
    },
    (fn) => fn(),
  );
  return { api, smtp, web, checks, logs };
}
test("Website alerts prefer the existing HTTPS sender over blocked SMTP", async () => {
  const { api, smtp, web } = mail();
  await api.sendEnquiryNotification(config, lead);
  assert.equal(web.length, 1);
  assert.equal(smtp.length, 0);
  const m = web[0];
  assert.equal(m.url, "https://api.resend.com/emails");
  assert.deepEqual(m.data.to, [config.to]);
  assert.equal(m.data.from, "verified@example.com");
  assert.equal(m.data.reply_to, lead.email);
  assert.ok(m.data.text.includes(lead.message));
  assert.match(m.headers["Idempotency-Key"], /^contact-[0-9a-f]{64}$/);
});
test("Contact alert can use HTTPS alone and never sends without a configured recipient", async () => {
  const h = mail();
  await h.api.sendEnquiryNotification(null, lead);
  assert.equal(h.web.length, 1);
  const empty = mail({ recipient: "" });
  await assert.rejects(empty.api.sendEnquiryNotification(null, lead));
  assert.equal(empty.web.length, 0);
});
test("Failed or missing mail provider falls back to SMTP with the visitor as reply-to", async () => {
  for (const opts of [{ provider: false }, { reject: true }]) {
    const h = mail(opts);
    await h.api.sendEnquiryNotification(config, lead);
    assert.equal(h.smtp.length, 1);
    assert.equal(h.smtp[0].to, config.to);
    assert.ok(JSON.stringify(h.smtp[0].replyTo).includes(lead.email));
  }
  const h = mail({ reject: true, offline: true });
  await assert.rejects(h.api.sendEnquiryNotification(config, lead));
});
test("Growth Plan keeps its existing recipient, subject and idempotency key", async () => {
  const h = mail();
  await h.api.notifyGrowthBrief(lead.email, "Brief", "abc");
  assert.deepEqual(h.web[0].data.to, ["avi@exchangefour.com"]);
  assert.equal(h.web[0].data.subject, "Growth Plan brief · abc");
  assert.equal(h.web[0].headers["Idempotency-Key"], "growth-abc");
});

const avi = "avi@exchangefour.com";
const devin = "devin@exchangefour.com";
const team = { ...config, to: avi + ", " + devin };
test("Only configured recipients receive separate, retry-safe alerts", async () => {
  const h = mail({ recipient: team.to + ", AVI@exchangefour.com, " });
  const request = { ...lead, to: "another@example.com" };
  await h.api.sendEnquiryNotification(null, request);
  assert.deepEqual(
    h.web.map((m) => m.data.to),
    [[avi], [devin]],
  );
  assert.ok(h.web.every((m) => m.data.reply_to === lead.email));
  const keys = () => h.web.map((m) => m.headers["Idempotency-Key"]);
  assert.notEqual(keys()[0], keys()[1]);
  await h.api.sendEnquiryNotification(team, request);
  assert.deepEqual(keys().slice(0, 2), keys().slice(2));
  const empty = mail({ recipient: " , " });
  await assert.rejects(empty.api.sendEnquiryNotification(null, lead));
});
test("Only the rejected recipient falls back to SMTP and a failure cannot cancel the other alert", async () => {
  for (const offline of [true, false]) {
    const h = mail({ reject: avi, offline });
    const task = h.api.sendEnquiryNotification(team, lead);
    if (offline) await assert.rejects(task);
    else await task;
    assert.deepEqual(
      h.web.map((m) => m.data.to),
      [[avi], [devin]],
    );
    assert.deepEqual(
      h.smtp.map((m) => m.to),
      [avi],
    );
  }
});
test("Delivery checks run after the response and check the exact recipient without logging enquiry data", async () => {
  for (const [event, expected] of [
    ["delivered", "delivered"],
    ["bounced", "bounced"],
    ["wrong", "mismatch"],
    ["denied", "unavailable 403"],
  ]) {
    const h = mail({ events: ["delivered", event] });
    const tasks = [];
    await h.api.sendEnquiryNotification(team, lead, (task) => tasks.push(task));
    assert.deepEqual(h.checks, []);
    await Promise.all(tasks.map((task) => task()));
    assert.deepEqual(h.checks, [0, 1]);
    assert.ok(h.logs.includes("Contact delivery 1 delivered"));
    assert.ok(
      h.logs.includes("Contact delivery 2 " + expected),
      JSON.stringify(h.logs),
    );
    for (const value of [lead.email, lead.message, avi, devin, "test-only"])
      assert.ok(!h.logs.join(" ").includes(value));
  }
});

test("Only Avi and Devin are valid production alert destinations, even with stale settings", async () => {
  const { api, web, smtp } = mail({
    production: true,
    recipient: "dev@exchangefour.com, " + avi + ",outside@example.org",
  });
  await api.sendEnquiryNotification(null, lead);
  assert.deepEqual(
    web.map((m) => m.data.to),
    [[avi]],
  );
  await assert.rejects(
    api.sendEnquiryNotification(
      { ...config, to: "Dev@exchangefour.com" },
      lead,
    ),
  );
  assert.equal(web.length, 1);
  assert.equal(smtp.length, 0);
});
test("The retired alert address is blocked even in previews", async () => {
  const h = mail({ recipient: "Dev@ExchangeFour.com" });
  await assert.rejects(h.api.sendEnquiryNotification(null, lead));
  assert.equal(h.web.length, 0);
});
