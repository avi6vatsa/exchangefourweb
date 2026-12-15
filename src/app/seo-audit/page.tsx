import type { Metadata } from "next";
import styles from "./audit.module.css";
import Footer from "@/components/Footer";
import SeoAuditForm from "@/components/SeoAuditForm";

export const metadata: Metadata = {
  alternates: { canonical: "/seo-audit" },
  title: "Exchangefour | Free SEO and AI Search Report",
  description:
    "Get a free, detailed SEO and AI search report. See where you rank on Google, who AI recommends and which changes to make first.",
  // Not indexed until launch (Plan 2 adds the online version). Remove this line and add the page to sitemap.ts then.
  robots: { index: false, follow: false },
};

const coverage = [
  {
    title: "AI recommendations",
    detail: "See how ChatGPT, Perplexity, Gemini and Claude answer questions your customers ask, and which businesses they name.",
    icon: "M20 11v6a2 2 0 0 1-2 2H9l-5 3v-5a2 2 0 0 1-1-2V6a2 2 0 0 1 2-2h6 M17 1l1.6 4.4L23 7l-4.4 1.6L17 13l-1.6-4.4L11 7l4.4-1.6z M7 14h5",
  },
  {
    title: "Google rankings & competitors",
    detail: "Find out where your site appears for the products or services you sell and who ranks ahead of you.",
    icon: "M16 16l5 5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0 M8 13v-3m5 3V8",
  },
  {
    title: "Google Maps visibility",
    detail: "For local businesses, see how your position changes across town and who takes the top spot in each neighborhood.",
    icon: "M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0z M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  },
  {
    title: "Business profile & reviews",
    detail: "Compare your Google Business Profile categories, star rating and review count with nearby competitors.",
    icon: "M12 2l3 6.5 7 1-5 5 1.2 7L12 18l-6.2 3.5 1.2-7-5-5 7-1z",
  },
  {
    title: "Keyword demand",
    detail: "See estimated monthly searches for relevant terms so you can decide which services and pages deserve attention first.",
    icon: "M3 20h18 M6 16v-4m6 4V8m6 8V4",
  },
  {
    title: "Backlinks & authority",
    detail: "See how many websites link to yours, how many links they send and what those numbers say about your site’s authority.",
    icon: "M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-2 2 M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l2-2",
  },
  {
    title: "Website health",
    detail: "Spot issues with page titles, headings, internal links and mobile layouts that can make your site harder to find or use.",
    icon: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M2 9h20 M6 14h5m-5 3h9",
  },
  {
    title: "Your action plan",
    detail: "Get a summary of what’s holding you back, one fix you can make right away and a plan for what to tackle and measure next.",
    icon: "M3 6l2 2 4-4m3 2h9 M3 13l2 2 4-4m3 2h9 M4 20h3m5 0h9",
  },
];

export default function SeoAuditPage() {
  return (
    <>
      <section className={styles.stage}>
        <div className={styles.hero}>
          <p className={styles.tag}>Free SEO &amp; AI search audit</p>
          <h1>Who does AI recommend<br /> <em>instead of you?</em></h1>
          <p className={styles.lead}>
            Get a free, detailed report on where you rank on Google, which competitors AI recommends
            and what to fix first.
          </p>
          <SeoAuditForm />
        </div>
      </section>

      <section className={styles.coverage} aria-labelledby="report-contents">
        <h2 id="report-contents">Everything you get in your <em>free report</em></h2>
        <p>We’ll email you a link to read it online or download a PDF. No call required.</p>
        <ul>
          {coverage.map(({ title, detail, icon }) => (
            <li key={title}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={icon} />
              </svg>
              <div>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            </li>
          ))}
        </ul>
        <a className="action" href="#website">Get my free report <span aria-hidden="true">↑</span></a>
      </section>
      <Footer />
    </>
  );
}
