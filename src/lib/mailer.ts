import { createHash } from "node:crypto";
import nodemailer, { type Transporter } from "nodemailer";
import type { Attribution } from "@/lib/attribution";

// Internal email notification. GHL is the system of record for enquiries.
const CONNECT_TIMEOUT_MS = 10_000;
const contactTeam = new Set(["avi@exchangefour.com", "devin@exchangefour.com"]);

type MailConfig = {
  host: string;
  port: number;
  user: string;
  pass: string;
  to: string;
};

export function getMailConfig(): MailConfig | null {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT);
  const user = process.env.SMTP_USER;
  const to = process.env.CONTACT_NOTIFY_TO;

  /* Google displays app passwords in four groups of four, and they get pasted
     that way. The spaces are presentation, not part of the secret — SMTP auth
     fails with them left in, and the error ("Username and Password not
     accepted") points at the wrong problem entirely. */
  const pass = process.env.SMTP_PASS?.replace(/\s+/g, "");

  if (!host || !user || !pass || !to || !Number.isFinite(port)) return null;
  return { host, port, user, pass, to };
}

let transporter: Transporter | null = null;

/** Built once and reused, so repeat submissions do not renegotiate TLS. */
function getTransporter(config: MailConfig): Transporter {
  if (transporter) return transporter;

  transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    // 465 is implicit TLS; 587 upgrades with STARTTLS.
    secure: config.port === 465,
    auth: { user: config.user, pass: config.pass },
    connectionTimeout: CONNECT_TIMEOUT_MS,
    greetingTimeout: CONNECT_TIMEOUT_MS,
    socketTimeout: CONNECT_TIMEOUT_MS,
  });

  return transporter;
}

/**
 * Strips CR/LF from anything that lands in a header.
 *
 * A newline inside a subject line is how header injection works — it lets
 * submitted text append headers of its own, Bcc included. Nodemailer encodes
 * headers properly, but the value is cleaned here too rather than relying on
 * that one layer.
 */
function headerSafe(value: string): string {
  return value
    .replace(/[\r\n]+/g, " ")
    .trim()
    .slice(0, 200);
}

function body(
  name: string,
  email: string,
  message: string,
  a: Attribution | null,
): string {
  const lines = [
    "New enquiry from the website contact form.",
    "",
    `Name:    ${name}`,
    `Email:   ${email}`,
    "",
    "Message:",
    message,
    "",
    "—",
  ];

  if (!a) {
    lines.push(
      "Source: not recorded (no attribution stored in this visitor's browser)",
    );
    return lines.join("\n");
  }

  lines.push(
    `Source:      ${a.utmSource ?? "direct"}${a.utmMedium ? ` / ${a.utmMedium}` : ""}`,
  );
  if (a.utmCampaign) lines.push(`Campaign:    ${a.utmCampaign}`);
  if (a.landingPage) lines.push(`Landed on:   ${a.landingPage}`);
  if (a.referrer) lines.push(`Referrer:    ${a.referrer}`);
  lines.push(`First seen:  ${a.capturedAt}`);
  return lines.join("\n");
}

export type Notification = {
  name: string;
  email: string;
  message: string;
  attribution: Attribution | null;
};

/**
 * Sends the notification. Throws on failure so the caller can decide what that
 * means — a failed notification is not automatically a failed submission.
 *
 * Plain text only: this is an internal alert, and text cannot carry anything
 * that renders unexpectedly in whichever client opens it.
 */
export async function sendEnquiryNotification(
  config: MailConfig | null,
  notification: Notification,
  schedule?: (task: () => Promise<void>) => void,
): Promise<void> {
  const addresses = config?.to || process.env.CONTACT_NOTIFY_TO || "";
  const recipients = [
    ...new Set(
      addresses
        .split(",")
        .map((address) => address.trim().toLowerCase())
        .filter(Boolean)
        .filter(
          (address) =>
            address !== "dev@exchangefour.com" &&
            (process.env.NODE_ENV !== "production" || contactTeam.has(address)),
        ),
    ),
  ];
  if (!recipients.length)
    throw Error("Missing internal notification recipient");
  const name = headerSafe(notification.name);
  const subject = `New website enquiry — ${name}`;
  const text = body(
    name,
    notification.email,
    notification.message,
    notification.attribution,
  );
  // Retrying the same enquiry after a partial CRM write should not email twice.
  const bucket = Math.floor(Date.now() / 600_000);
  const results = await Promise.allSettled(
    recipients.map(async (to, index) => {
      const reference = createHash("sha256")
        .update(JSON.stringify([to, subject, text, bucket]))
        .digest("hex");
      const sent = await deliverViaHttps(
        to,
        notification.email,
        subject,
        text,
        "contact-" + reference,
      );
      const slot = index + 1;
      if (sent) {
        const id = sent.id;
        if (id && schedule) schedule(() => checkDelivery(id, to, slot));
        else console.info("Contact delivery", slot, "accepted");
        return;
      }
      if (!config) throw Error("Missing mail transport");
      const info = await getTransporter(config).sendMail({
        from: { name: "Exchange Four website", address: config.user },
        to,
        replyTo: { name, address: notification.email },
        subject,
        text,
      });
      if (!info.accepted?.length) throw Error("Message not accepted");
      console.info("Contact delivery", slot, "smtp accepted");
    }),
  );
  if (results.some((result) => result.status === "rejected"))
    throw Error("Contact notification incomplete");
}

// A send acknowledgement alone cannot distinguish delivery from a later bounce.
// Check each provider receipt after the HTTP response. Log only the position in
// CONTACT_NOTIFY_TO and the result, never the visitor or the message.
async function checkDelivery(id: string, to: string, slot: number) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  for (const delay of [4000, 12000, 30000]) {
    await new Promise((resolve) => setTimeout(resolve, delay));
    try {
      const response = await fetch(
        "https://api.resend.com/emails/" + encodeURIComponent(id),
        {
          headers: { Authorization: "Bearer " + key },
          cache: "no-store",
          signal: AbortSignal.timeout(5000),
        },
      );
      if (!response.ok) {
        if (response.status === 429 || response.status >= 500) continue;
        console.warn("Contact delivery", slot, "unavailable", response.status);
        return;
      }
      const data = await response.json();
      if (
        !Array.isArray(data?.to) ||
        data.to.length !== 1 ||
        data.to[0] !== to
      ) {
        console.warn("Contact delivery", slot, "mismatch");
        return;
      }
      const event = data.last_event;
      if (["delivered", "opened", "clicked"].includes(event)) {
        console.info("Contact delivery", slot, event);
        return;
      }
      if (
        ["bounced", "failed", "suppressed", "complained", "canceled"].includes(
          event,
        )
      ) {
        console.warn("Contact delivery", slot, event);
        return;
      }
    } catch {
      // A failed status lookup must never resend the email.
    }
  }
  console.warn("Contact delivery", slot, "unconfirmed");
}

/** Proves the credentials and the connection without sending anything. */
export async function verifyMailer(config: MailConfig): Promise<void> {
  await getTransporter(config).verify();
}

export async function notifyGrowthBrief(
  email: string,
  text: string,
  reference: string,
) {
  const to = "avi@exchangefour.com";
  const subject = "Growth Plan brief · " + reference;
  if (await deliverViaHttps(to, email, subject, text, "growth-" + reference))
    return;
  const config = getMailConfig();
  if (!config) throw Error("Missing mail transport");
  const info = await getTransporter(config).sendMail({
    messageId: "<growth-" + reference + "@exchangefour.com>",
    from: { name: "Exchange Four", address: config.user },
    to,
    subject,
    replyTo: email,
    text,
  });
  if (!info.accepted?.length) throw Error("Message not accepted");
}

// Use the same verified sender for both forms. SMTP remains available when the
// provider is missing or rejects a message. The destination is server-owned.
async function deliverViaHttps(
  to: string,
  email: string,
  subject: string,
  text: string,
  keyId: string,
) {
  const from = process.env.GROWTH_EMAIL_FROM;
  const key = process.env.RESEND_API_KEY;
  if (from && key) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + key,
          "Content-Type": "application/json",
          "Idempotency-Key": keyId,
        },
        body: JSON.stringify({
          from,
          to: [to],
          subject,
          reply_to: email,
          text,
        }),
        signal: AbortSignal.timeout(12000),
      });
      if (response.ok) {
        const receipt = await response.json().catch(() => null);
        return {
          id:
            typeof receipt?.id === "string"
              ? (receipt.id as string)
              : undefined,
        };
      }
      const reason = await response.json().catch(() => null);
      console.warn(
        "Internal mail provider rejected send",
        response.status,
        String(reason?.name)
          .replace(/[^a-z_]/gi, "")
          .slice(0, 45),
      );
    } catch {
      console.warn("Internal mail provider unavailable");
    }
  }
  return null;
}
