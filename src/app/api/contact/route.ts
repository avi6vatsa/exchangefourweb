import { NextResponse } from "next/server";
import { z } from "zod";
import { captureEnquiry, getGhlConfig } from "@/lib/ghl";
import { getMailConfig, sendEnquiryNotification } from "@/lib/mailer";

/**
 * Durable capture for contact-form enquiries.
 *
 * This exists because the form previously had no server side at all: validation
 * was advisory, the rate limit lived in the visitor's own browser, and the
 * enquiry was only ever an email. An email that bounces or lands in spam is a
 * lead nobody can recover. The record is written here first; the notification is
 * a second, separate delivery.
 */
export const dynamic = "force-dynamic";

/* Mirrors the client schema. Not duplication for its own sake — the client
   schema is a courtesy to the person typing, and anything that reaches this
   route may not have come from that form at all. */
const schema = z.object({
  name: z.string().trim().min(1).max(256),
  email: z.string().trim().email().max(256),
  message: z.string().trim().min(1).max(5000),
  consent: z.literal(true),
  /* Honeypot: present in the markup, hidden from people, must arrive empty.
     Bounded but NOT required-empty here on purpose — rejecting it in the schema
     would answer a bot with 400, telling it the submission was refused and
     which shape to try next. It is checked below instead, and answered 200. */
  company: z.string().max(256).optional(),
  attribution: z
    .object({
      utmSource: z.string().max(255).optional(),
      utmMedium: z.string().max(255).optional(),
      utmCampaign: z.string().max(255).optional(),
      landingPage: z.string().max(255).optional(),
      referrer: z.string().max(255).optional(),
      capturedAt: z.string().max(64),
    })
    .nullish(),
});

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

/* In-process, so it resets on redeploy and is per-instance. That is a real
   limit worth naming: it raises the cost of abuse rather than removing it, and
   it only holds while the app runs as a single instance. A shared store is the
   upgrade path if this ever scales out. */
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);

  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }

  recent.push(now);
  hits.set(ip, recent);

  // Cheap sweep so the map cannot grow without bound.
  if (hits.size > 5_000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return false;
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Malformed request." }, { status: 400 });
  }

  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid submission." }, { status: 400 });
  }

  // A filled honeypot is a bot. Answer 200 so it learns nothing from the reply.
  if (parsed.data.company) {
    return NextResponse.json({ ok: true, captured: false });
  }

  /* Rate limit after validation, on purpose: bots and typos would otherwise
     burn through a real visitor's allowance from a shared office IP. */
  if (rateLimited(clientIp(request))) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Please try again shortly." },
      { status: 429 },
    );
  }

  const enquiry = {
    name: parsed.data.name,
    email: parsed.data.email,
    message: parsed.data.message,
    attribution: parsed.data.attribution ?? null,
  };

  /* Both paths are attempted independently and neither short-circuits the
     other. Recording the lead and telling someone about it are different jobs
     with different failure modes: the CRM being down should not swallow the
     alert, and a mail server refusing should not lose the record. */
  const ghlConfig = getGhlConfig();
  const mailConfig = getMailConfig();

  if (!ghlConfig) console.warn("Contact route: GHL not configured; nothing recorded in the CRM.");
  if (!mailConfig) console.warn("Contact route: SMTP not configured; no notification sent.");

  const [recorded, notified] = await Promise.all([
    ghlConfig
      ? captureEnquiry(ghlConfig, enquiry).then(
          () => true,
          (error) => {
            // Logged in full, reported vaguely — a GHL error can name the
            // location and the integration.
            console.error("Contact route: GHL capture failed", error);
            return false;
          },
        )
      : Promise.resolve(false),
    mailConfig
      ? sendEnquiryNotification(mailConfig, enquiry).then(
          () => true,
          (error) => {
            console.error("Contact route: SMTP notification failed", error);
            return false;
          },
        )
      : Promise.resolve(false),
  ]);

  /* Only losing both is a failure worth telling the visitor about. If either
     landed, a human can act on the enquiry, and asking someone to submit again
     would be inaccurate — the browser still has its own EmailJS send after this
     anyway, which is a third chance we do not get to observe from here. */
  if (!recorded && !notified) {
    return NextResponse.json(
      { ok: false, recorded, notified, error: "Could not record the enquiry." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, recorded, notified });
}
