import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { SERVICE_LINKS } from "@/lib/serviceLinks";
import "./contact.css";

const title = "Contact Exchange Four | Marketing & AI Automation";
const description =
  "Talk to Exchange Four about running your marketing, improving sales follow-up or building custom AI workflows for your business.";
export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    url: "/contact",
    siteName: "Exchange Four",
  },
  twitter: { card: "summary", title, description },
};

const questions = [
  {
    q: "What happens after I send my message?",
    a: "Someone on the team will read your message and reply by email. If you leave a number, we’ll call you to talk through what’s happening and what you’ve tried.",
  },
  {
    q: "What if I don’t know which service I need?",
    a: "Start with one example. Where did the last sale fall through? What does your team keep doing by hand? That gives us a place to start, whether you need a new campaign, a better sales conversation or a custom workflow.",
    link: { href: "/services", label: "See how the services work together" },
  },
  {
    q: "Can you work with my team and the tools we use?",
    a: "Yes. Tell us which parts your team wants to keep. For example, your sales reps can keep taking calls while we connect your ads, inbox and calendar so each rep gets the full conversation before the call.",
    link: { href: "/ai-automation", label: "Explore custom workflows" },
  },
  {
    q: "Can I start with a free audit?",
    a: "Yes. The SEO & AI Search Audit shows how customers find you. The Website Audit looks for what gets in their way once they reach your site.",
    link: { href: "/seo-audit", label: "SEO & AI Search Audit" },
    second: { href: "/website-audit", label: "Website Audit" },
  },
  {
    q: "How will you use my details?",
    a: "We use the details you share to respond to your enquiry. You can ask us to update or remove them at any time.",
    link: { href: "/legals/privacy-policy", label: "Read the privacy policy" },
  },
];

function Logo() {
  return (
    <Link
      href="/"
      prefetch={false}
      className="contact-logo"
      aria-label="Exchange Four home"
    >
      <Image
        width={880}
        height={272}
        src="/brand/exchange-four.svg"
        alt="Exchange Four"
        unoptimized
        priority
      />
    </Link>
  );
}
function Arrow() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.65"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 19 19 5M7 5h12v12" />
    </svg>
  );
}
export default function ContactPage() {
  return (
    <div id="exchange-contact">
      <header className="mast">
        <Logo />
        <nav aria-label="Services and page sections">
          <button
            type="button"
            className="service-trigger"
            popoverTarget="service-dropdown"
          >
            Services
          </button>
          <div id="service-dropdown" popover="auto" data-lenis-prevent="">
            {SERVICE_LINKS.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
                <span>{item.description}</span>
              </a>
            ))}
            <a className="service-overview" href="/services">
              All services
            </a>
          </div>
          <Link href="/case-studies">Case studies</Link>
          <Link href="/about">About us</Link>
          <a href="#faq">FAQs</a>
        </nav>
        <a className="plan" href="/growth-plan">
          90-Day Growth Plan <Arrow />
        </a>
      </header>
      <section className="contact-hero" id="contact">
        <div className="contact-rings" aria-hidden="true">
          <i />
          <i />
        </div>
        <div className="contact-wrap contact-grid">
          <div className="contact-intro">
            <Image
              className="contact-art"
              src="/brand/contact-letter.svg"
              width={190}
              height={164}
              alt=""
              unoptimized
            />
            <h1>
              What’s slowing
              <br />
              <span>you down?</span>
            </h1>
            <p>
              Tell us where you’re losing customers or spending too much time.
              We’ll suggest what to fix first and why.
            </p>
            <a className="direct-email" href="mailto:avi@exchangefour.com">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2.5" y="5" width="19" height="14" rx="3" />
                <path d="m3.5 7 8.5 6 8.5-6" />
              </svg>
              avi@exchangefour.com <Arrow />
            </a>
          </div>
          <div className="enquiry-card" id="message">
            <noscript>
              Please enable JavaScript to use the form, or email{" "}
              <a href="mailto:avi@exchangefour.com">avi@exchangefour.com</a>.
              <style>{".enquiry-card form{display:none}"}</style>
            </noscript>
            <ContactForm contactPage />
          </div>
        </div>
      </section>
      <section id="faq" aria-labelledby="contact-faq-heading">
        <div className="contact-wrap contact-grid">
          <Reveal>
            <h2 id="contact-faq-heading">
              Before you
              <br />
              <span>get in touch.</span>
            </h2>
          </Reveal>
          <div className="contact-answers">
            {questions.map(({ q, a, link, second }) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
                {link && (
                  <a href={link.href}>
                    {link.label} <Arrow />
                  </a>
                )}
                {second && (
                  <a href={second.href}>
                    {second.label} <Arrow />
                  </a>
                )}
              </details>
            ))}
          </div>
        </div>
      </section>
      <div className="contact-end">
        <nav className="contact-wrap" aria-label="Footer">
          <Logo />
          {SERVICE_LINKS.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
          <Link href="/case-studies">Case studies</Link>
          <Link href="/blog">Insights</Link>
          <a href="#contact">Back to top ↑</a>
        </nav>
        <Footer />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: questions.map(({ q, a }) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
