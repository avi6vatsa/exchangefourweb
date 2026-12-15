import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import Footer from "@/components/Footer";
import SeoAuditForm from "@/components/SeoAuditForm";

export const metadata: Metadata = {
  alternates: { canonical: "/seo-audit" },
  title: "Exchangefour | Free SEO and AI Search Report",
  description:
    "See where you rank on Google and the map, and whether ChatGPT, Perplexity, Gemini and Claude recommend you. A 13-page report by email.",
  // Not indexed until launch (Plan 2 adds the online version). Remove this line and add the page to sitemap.ts then.
  robots: { index: false, follow: false },
};

export default function SeoAuditPage() {
  return (
    <>
      <section className="px-6 pb-16 pt-20 md:px-10 md:pb-20 md:pt-28">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <h1>
              See who Google and ChatGPT
              <br />
              send your customers to.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-sm font-medium uppercase tracking-widest text-text-muted">
              Free SEO and AI Search report
            </p>
            <p className="mx-auto mt-2 max-w-lg text-text-muted">
              Tell us about your business. We run the searches your customers run and send you a 13-page report.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line/20 px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-2">
          <Reveal>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-text-muted">What you get</p>
            <h2 className="max-w-md">Real searches. Not guesses.</h2>
            <ul className="mt-6 max-w-sm space-y-3 text-text-muted">
              <li>Where you rank on Google for the searches that bring in customers.</li>
              <li>For local businesses: where you show up on the map, across your city.</li>
              <li>Whether ChatGPT, Perplexity, Gemini and Claude name you when someone asks.</li>
              <li>One fix you can make this week. Or we&rsquo;ll make it for you.</li>
            </ul>
            <p className="mt-6 max-w-sm text-text-muted">
              Every number comes from a live search. If a check doesn&rsquo;t run, the report says so. US businesses
              only, for now.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <SeoAuditForm />
          </Reveal>
        </div>
      </section>

      <Footer />
    </>
  );
}
