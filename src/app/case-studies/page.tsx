import type { Metadata } from "next";
import ContactCta from "@/components/ContactCta";
import Footer from "@/components/Footer";
import CaseStudyRow from "@/components/CaseStudyRow";
import { CASE_STUDIES, INDUSTRIES } from "@/content/case-studies";

export const metadata: Metadata = {
  alternates: { canonical: "/case-studies" },
  title: "Case Studies | Exchange Four Agency",
  description:
    "Client programmes and the numbers they produced — website builds, SEO, Google Ads, funnels and YouTube campaigns across 23 engagements.",
};

/* Claims from the deck cover. Deliberately not a case-study count: the cover
   says 17 and we publish 23, because the YouTube campaigns are included here. */
const HEADLINE_STATS = [
  { value: "500+", label: "Projects delivered" },
  { value: "$2M+", label: "Revenue generated" },
  { value: "16×", label: "Average ROAS" },
];

export default function CaseStudiesIndex() {
  const studies = [...CASE_STUDIES].sort((a, b) => a.order - b.order);

  return (
    <>
      <section className="px-8 pt-24 pb-16 lg:px-16 lg:pt-32">
        <div className="mx-auto w-full max-w-[80rem]">
          <p className="mb-4 text-[0.75rem] tracking-[0.16em] uppercase text-accent">
            Case studies
          </p>
          <h1 className="heading-style-h2 max-w-[42.75rem]">Real results.</h1>
          <p className="mt-6 max-w-[34rem] text-[1rem] leading-[1.5] text-text-muted">
            Proof of what happens when strategy, creativity and execution line up.
          </p>

          <dl className="mt-12 flex flex-wrap gap-x-14 gap-y-8">
            {HEADLINE_STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="font-[family-name:var(--font-heading)] text-[2.5rem] leading-none font-medium">
                  {stat.value}
                </dt>
                <dd className="mt-2 text-[0.8125rem] tracking-[0.08em] uppercase text-text-muted">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Industry marquee, as on the reference. `aria-hidden` because it is a
          decorative restatement of information already in every row below, and
          a screen reader reading 23 industries twice helps nobody. */}
      <div className="marquee border-y border-line/30 py-4" aria-hidden="true">
        <div className="marquee_track">
          {[0, 1].map((copy) => (
            <span key={copy} className="marquee_group">
              {INDUSTRIES.map((industry) => (
                <span key={industry} className="marquee_item">
                  {industry}
                </span>
              ))}
              <span className="marquee_item">and many more</span>
            </span>
          ))}
        </div>
      </div>

      <section className="px-8 py-20 lg:px-16 lg:py-24">
        <div className="mx-auto w-full max-w-[80rem]">
          <ul className="border-t border-line/30">
            {studies.map((study) => (
              <CaseStudyRow key={study.slug} study={study} />
            ))}
          </ul>
        </div>
      </section>

      <ContactCta />
      <Footer />
    </>
  );
}
