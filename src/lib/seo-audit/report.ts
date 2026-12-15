/** Server-only: reads a finished report from the report service. The service key never reaches the browser. */
export type Report = { business_name: string; html: string; pdf_url: string };

const TOKEN = /^[A-Za-z0-9_-]{20,64}$/;

export async function getReport(token: string): Promise<Report | null> {
  if (!TOKEN.test(token)) return null;
  const base = process.env.SEO_AUDIT_SERVICE_URL;
  const key = process.env.SEO_AUDIT_SERVICE_KEY;
  if (!base || !key) {
    console.error("seo-audit: SEO_AUDIT_SERVICE_URL or SEO_AUDIT_SERVICE_KEY is not set");
    return null;
  }
  const res = await fetch(`${base.replace(/\/$/, "")}/api/reports/${token}`, {
    headers: { "X-Service-Key": key },
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`report service answered ${res.status}`);
  return (await res.json()) as Report;
}

/** A plain download name, built from the business name. */
export function pdfFileName(businessName: string): string {
  const slug = businessName.normalize("NFKD").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
  return `${slug || "Your"}-SEO-AI-Search-Report.pdf`;
}
