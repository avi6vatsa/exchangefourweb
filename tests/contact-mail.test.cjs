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
  recipient = config.to,
} = {}) {
  const smtp = [],
    web = [],
    api = {};
  const env = {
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
    web.push({ url, headers: opts.headers, data: JSON.parse(opts.body) });
    return Response.json(reject ? { name: "rejected" } : { id: "sent" }, {
      status: reject ? 400 : 200,
    });
  };
  new Function("exports", "require", "process", "fetch", outputText)(
    api,
    load,
    { env },
    fetch,
  );
  return { api, smtp, web };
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
