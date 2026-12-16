import { createHash, createHmac } from "node:crypto";
import { z } from "zod";
import { saveGrowthBrief, saveGrowthLead } from "@/lib/ghl";
import { notifyGrowthBrief } from "@/lib/mailer";
export const dynamic = "force-dynamic";
const line = z
  .string()
  .trim()
  .min(1)
  .max(500)
  .regex(/^[^\r\n<>]+$/);
const schema = z
  .object({
    contact: z
      .string()
      .trim()
      .min(1)
      .max(120)
      .regex(/^[^\r\n<>]+$/),
    email: z.string().trim().email().max(254),
    website: z
      .string()
      .trim()
      .toLowerCase()
      .max(253)
      .regex(/^(?:[a-z0-9][a-z0-9-]{0,62}\.)+[a-z]{2,63}$/),
    offer: line,
    market: line,
    goal: line,
    notes: z
      .string()
      .trim()
      .max(500)
      .regex(/^[^\r\n<>]*$/)
      .default(""),
    company: z.literal("").optional(),
  })
  .strict();
const leadSchema = schema
  .pick({ email: true, contact: true, website: true, company: true })
  .extend({ stage: z.literal("start") });
const submissions = z.union([leadSchema, schema]);
const leads = new Map<string, { expires: number; pending: Promise<boolean> }>();
const attempts = new Map<string, number[]>();
type Receipt = {
  expires: number;
  saved: boolean;
  sent: boolean;
  running?: Promise<void>;
};
const receipts = new Map<string, Receipt>();
const reply = (status: number) =>
  Response.json(
    { ok: status === 200 },
    { status, headers: { "Cache-Control": "no-store" } },
  );
const contactRef = (id: string) =>
  createHash("sha256").update(String(id)).digest("hex").slice(0, 16);
export async function POST(req: Request) {
  if (
    req.headers.get("origin") !== new URL(req.url).origin &&
    !["https://www.exchangefour.com", "https://exchangefour.com"].includes(
      req.headers.get("origin") || "",
    )
  )
    return reply(403);
  if (req.headers.get("content-type") !== "application/json") return reply(415);
  const length = Number(req.headers.get("content-length"));
  if (!length || length > 16000) return reply(413);
  const parsed = submissions.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return reply(400);
  const now = Date.now();
  const ip =
    req.headers.get("x-real-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0] ||
    "unknown";
  for (const [key, times] of attempts)
    if (times.at(-1)! < now - 600000) attempts.delete(key);
  for (const [key, r] of receipts) if (r.expires < now) receipts.delete(key);
  const recent = (attempts.get(ip) || []).filter((t) => t > now - 600000);
  if (recent.length >= 10) return reply(429);
  attempts.set(ip, [...recent, now]);
  for (const [key, item] of leads) if (item.expires < now) leads.delete(key);
  if ("stage" in parsed.data) {
    const lead = parsed.data;
    const key = createHash("sha256")
      .update(JSON.stringify([lead.email, lead.contact, lead.website]))
      .digest("hex");
    let entry = leads.get(key);
    if (!entry) {
      const pending = saveGrowthLead(lead).then(
        (id) => {
          console.info("Growth Plan first step saved", contactRef(id));
          return true;
        },
        () => {
          leads.delete(key);
          console.error("Growth Plan first step failed");
          return false;
        },
      );
      entry = { pending, expires: now + 3600000 };
      leads.set(key, entry);
    }
    return reply((await entry.pending) ? 200 : 503);
  }
  const { contact, email, website, offer, market, goal, notes } = parsed.data;
  const reference = createHash("sha256")
    .update(
      JSON.stringify([email, website, contact, offer, market, goal, notes]),
    )
    .digest("hex")
    .slice(0, 18);
  const text = [
    "Growth Plan request · " + reference,

    "Name: " + contact,
    "Email: " + email,
    "Website: https://" + website,
    "Product or service: " + offer,
    "Target area: " + market,
    "90-day goal: " + goal,
    "Notes: " + (notes || "None"),
    "",
    "Brief received. Check GoHighLevel for a confirmed booking and successful $497 payment before starting research.",
  ].join("\n");
  const receipt: Receipt = receipts.get(reference) || {
    expires: now + 3600000,
    saved: false,
    sent: false,
  };
  // A short-lived signed receipt carries partial delivery across server restarts.
  const secret =
    process.env.GHL_API_KEY ||
    process.env.SMTP_PASS ||
    process.env.RESEND_API_KEY;
  const proof = (step: string, hour: number) =>
    createHmac("sha256", secret || "")
      .update(["growth-retry", reference, step, hour].join(":"))
      .digest("hex");
  const hour = Math.floor(now / 3600000);
  const token = req.headers
    .get("cookie")
    ?.match(/(?:^|; *)growth_retry=([a-f0-9]{64})/)?.[1];
  if (secret && token) {
    for (const h of [hour, hour - 1]) {
      if (token === proof("saved", h)) receipt.saved = true;
      if (token === proof("sent", h)) receipt.sent = true;
    }
  }
  receipts.set(reference, receipt);
  if (!receipt.running) {
    receipt.running = Promise.all([
      receipt.saved
        ? null
        : saveGrowthBrief({ contact, email, website }, text).then(
            (id) => {
              console.info("Growth Plan complete brief saved", contactRef(id));
              receipt.saved = true;
            },
            () => console.error("Growth Plan CRM write failed", reference),
          ),
      receipt.sent
        ? null
        : notifyGrowthBrief(email, text, reference).then(
            () => {
              receipt.sent = true;
            },
            () => console.error("Growth Plan email failed", reference),
          ),
    ]).then(() => {
      receipt.running = undefined;
    });
  }
  await receipt.running;
  if (receipt.saved) console.info("Growth Plan CRM saved", reference);
  if (!receipt.saved || !receipt.sent) {
    const response = reply(503);
    if (secret && (receipt.saved || receipt.sent)) {
      const value = proof(receipt.saved ? "saved" : "sent", hour);
      response.headers.set(
        "Set-Cookie",
        "growth_retry=" +
          value +
          "; Path=/api/growth-plan; HttpOnly; Secure; SameSite=Strict; Max-Age=3600",
      );
    }
    return response;
  }
  console.info("Growth Plan saved and emailed", reference);
  return reply(200);
}
