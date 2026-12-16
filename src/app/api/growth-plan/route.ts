import { createHash } from "node:crypto";
import { z } from "zod";
import { saveGrowthBrief } from "@/lib/ghl";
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
  const parsed = schema.safeParse(await req.json().catch(() => null));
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
  const { contact, email, website, offer, market, goal, notes } = parsed.data;
  const reference = createHash("sha256")
    .update(
      JSON.stringify([email, website, contact, offer, market, goal, notes]),
    )
    .digest("hex")
    .slice(0, 18);
  const text = [
    "Growth Plan request · " + reference,
    new Date().toISOString(),
    "Name: " + contact,
    "Email: " + email,
    "Website: https://" + website,
    "Product or service: " + offer,
    "Target area: " + market,
    "90-day goal: " + goal,
    "Notes: " + (notes || "None"),
    "",
    "$497 plan and one-hour consultation requested. No payment or appointment yet.",
  ].join("\n");
  const receipt: Receipt = receipts.get(reference) || {
    expires: now + 3600000,
    saved: false,
    sent: false,
  };
  receipts.set(reference, receipt);
  if (!receipt.running) {
    receipt.running = Promise.all([
      receipt.saved
        ? null
        : saveGrowthBrief(email, text).then(
            () => {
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
  if (!receipt.saved || !receipt.sent) return reply(503);
  console.info("Growth Plan saved and emailed", reference);
  return reply(200);
}
