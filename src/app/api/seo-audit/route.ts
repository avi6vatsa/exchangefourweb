import { recordAuditLead, retiredAddress } from "@/lib/audit-leads";
import { z } from "zod";
import { seoAuditSchema, siteOrigin } from "@/lib/seo-audit/schema";

/** Turns the form into a request to the report service. The service key stays on this server. */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ status: "invalid", errors: {} }, { status: 400 });
  }
  const parsed = seoAuditSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { status: "invalid", errors: z.flattenError(parsed.error).fieldErrors },
      { status: 400 },
    );
  }
  const d = parsed.data;

  // Bots: a filled honeypot or a form sent within 3 seconds gets a normal-looking answer and nothing else.
  if (d.company_site || Date.now() - d.started_at < 3000) {
    return Response.json({ status: "queued" });
  }

  if (retiredAddress(d.email)) {
    return Response.json({ status: "invalid", errors: { email: ["Use an active email address."] } }, { status: 400 });
  }
  const ip = clientIp(request);
  if (process.env.TURNSTILE_SECRET_KEY && !(await turnstileOk(d.turnstile_token, ip))) {
    return Response.json(
      { status: "invalid", errors: { turnstile: ["Please complete the check and try again."] } },
      { status: 400 },
    );
  }

  const base = process.env.SEO_AUDIT_SERVICE_URL;
  const key = process.env.SEO_AUDIT_SERVICE_KEY;
  if (!base || !key) {
    console.error("seo-audit: SEO_AUDIT_SERVICE_URL or SEO_AUDIT_SERVICE_KEY is not set");
    return Response.json({ status: "error" }, { status: 503 });
  }

  const local = d.market === "local" || d.market === "both";
  const payload = {
    website: siteOrigin(d.website),
    business_name: d.business_name,
    offer: d.offer,
    customer: d.customer,
    market: d.market,
    city: local ? d.city || null : null,
    state: local ? d.state || null : null,
    email: d.email,
    keywords: d.keywords || null,
    competitors: (d.competitors ?? []).filter(Boolean).map(siteOrigin).filter(Boolean),
    known_issues: d.known_issues || null,
    client_ip: ip,
  };

  let res: Response;
  try {
    res = await fetch(`${base.replace(/\/$/, "")}/api/requests`, {
      method: "POST",
      headers: { "content-type": "application/json", "X-Service-Key": key },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
  } catch (e) {
    console.error("seo-audit: service unreachable", e);
    return Response.json({ status: "error" }, { status: 503 });
  }

  if (res.status === 422) {
    // The service's own checks are stricter in places (business name). Hand its reasons to the form.
    const detail = ((await res.json().catch(() => ({}))) as { detail?: { loc?: unknown[]; msg?: string }[] }).detail;
    const errors: Record<string, string[]> = {};
    for (const item of detail ?? []) {
      const field = String(item.loc?.[1] ?? "form");
      (errors[field] ??= []).push(String(item.msg ?? "Check this field.").replace(/^Value error, /, ""));
    }
    return Response.json({ status: "invalid", errors }, { status: 400 });
  }
  if (!res.ok) {
    console.error("seo-audit: service answered", res.status);
    return Response.json({ status: "error" }, { status: 503 });
  }
  const { status } = (await res.json()) as { status: string };
  if ((status === "queued" || status === "non_us") && payload.website) {
    recordAuditLead({
      email: d.email, name: "", attribution: null,
      audit: { title: "SEO & AI Search Audit", tag: "seo-audit", website: payload.website },
      message: [
        "Business: " + d.business_name, "Website: " + payload.website,
        "Offer: " + d.offer, "Customers: " + d.customer,
        "Market: " + [d.market, payload.city, payload.state].filter(Boolean).join(", "),
        d.keywords && "Keywords: " + d.keywords,
        payload.competitors.length && "Competitors: " + payload.competitors.join(", "),
        d.known_issues && "Known issues: " + d.known_issues,
        "Request status: " + status,
      ].filter(Boolean).join("\n"),
    });
  }
  return Response.json({ status });
}

function clientIp(request: Request): string {
  // Railway's edge sets X-Real-IP to the client's address. Without it, take the last
  // X-Forwarded-For entry (added by the proxy), never the first (whatever the client sent).
  const real = request.headers.get("x-real-ip")?.trim();
  if (real) return real;
  const hops = (request.headers.get("x-forwarded-for") ?? "").split(",").map((h) => h.trim()).filter(Boolean);
  return hops.at(-1) ?? "";
}

async function turnstileOk(token: string | undefined, ip: string): Promise<boolean> {
  if (!token) return false;
  try {
    const form = new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY!, response: token });
    if (ip) form.set("remoteip", ip);
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: form,
      signal: AbortSignal.timeout(5000),
      cache: "no-store",
    });
    return Boolean(((await r.json()) as { success?: boolean }).success);
  } catch {
    return false;
  }
}
