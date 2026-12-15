import { getReport, pdfFileName } from "@/lib/seo-audit/report";

/** Sends the visitor to a short-lived signed link for their PDF. */
export async function GET(_request: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const report = await getReport(token);
  if (!report) return new Response("Not found", { status: 404 });
  const url = new URL(report.pdf_url);
  url.searchParams.set("download", pdfFileName(report.business_name));
  return Response.redirect(url.toString(), 302);
}
