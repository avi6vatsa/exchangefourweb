import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReportFrame from "@/components/ReportFrame";
import { getReport } from "@/lib/seo-audit/report";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Exchangefour | Your SEO and AI Search Report",
  robots: { index: false, follow: false },
};

const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "/contact";

export default async function ReportPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const report = await getReport(token);
  if (!report) notFound();

  return (
    <>
      <div className="sticky top-[65px] z-10 border-b border-line/20 bg-bg-dark px-4 py-3 text-text-on-dark md:px-10">
        <div className="mx-auto flex max-w-[816px] flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium">{report.business_name}: SEO and AI Search report</p>
          <div className="flex gap-2">
            <a
              href={`/seo-audit/report/${token}/pdf`}
              className="border border-current/40 px-4 py-2 text-xs font-medium tracking-wide hover:bg-white/10"
            >
              Download PDF
            </a>
            <a href={BOOKING_URL} className="bg-bg px-4 py-2 text-xs font-medium tracking-wide text-text hover:bg-secondary-hover">
              Book your strategy call
            </a>
          </div>
        </div>
      </div>
      <div className="bg-[#777] py-6">
        <ReportFrame html={report.html} title={`${report.business_name} SEO and AI Search report`} />
      </div>
    </>
  );
}
