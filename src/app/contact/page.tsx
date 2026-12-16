import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Footer from "@/components/Footer";
import ContactFormLazy from "@/components/ContactFormLazy";
import { PROCESS_STEPS, SERVICES } from "@/lib/content";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact | Exchange Four Agency",
  description:
    "Tell us what you are trying to fix and we will come back with a straight answer. Talk to Exchange Four about strategy, paid ads, SEO and funnels.",
};

/* One source of truth for the questions, so the visible copy and the
   structured data below can never drift apart — Google treats FAQ markup that
   does not match what a visitor can read as a violation, and keeping two lists
   in step by hand is how that happens.

   Every answer here is drawn from something the site already states: the
   service list and process steps in lib/content.ts, the published case
   studies, and the privacy policy. Nothing about pricing, engagement length,
   response time or location, because none of that is established anywhere yet
   and inventing it on the page most likely to be read by a prospect would be
   the worst place to start. */
const FAQ: Array<{ q: string; a: string; link?: { href: string; label: string } }> = [
  {
    q: "What can Exchange Four help with?",
    /* Titles verbatim from SERVICES so this can never drift from the services
       page, and not lower-cased — doing that turned "CMO" into "cmo". */
    a: `Eight areas: ${SERVICES.slice(0, -1)
      .map((s) => s.title)
      .join(", ")}, and a ${SERVICES[SERVICES.length - 1].title}.`,
    link: { href: "/services", label: "See what each one covers" },
  },
  {
    q: "Do you advise, or do you build?",
    a: "Both, and the second is the part most engagements need. We go from infrastructure and automation down to the detail of a single asset — the unglamorous work that turns a strong idea into something that actually runs.",
  },
  {
    q: "How do you work alongside our existing team?",
    a: "As an extension of it rather than a vendor at arm's length. Your institutional knowledge is the part we cannot bring, so the work is built on top of it instead of around it.",
  },
  {
    q: "What if we need a specialist you do not have in-house?",
    a: "That is what the strategic partner network is for. Specialised expertise gets deployed on demand, with every partner working to the same strategy and tied to the same measurable outcomes.",
  },
  {
    q: "Can we see results from previous work?",
    a: "Yes. There are 23 published case studies, each one carrying the actual figures from the campaign rather than a summary of them.",
    link: { href: "/case-studies", label: "Read the case studies" },
  },
  {
    q: "What happens to the information we send?",
    a: "It reaches the team directly and is used to answer your enquiry. What we collect, how long it is kept and how to have it removed are all set out in the privacy policy.",
    link: { href: "/legals/privacy-policy", label: "Read the privacy policy" },
  },
];

/* What to write in the message field. The form has one open textarea, so what
   goes in it decides whether the first reply is useful or another round of
   questions. Mirrors the "we listen" step: goals, friction points, and why. */
const WHAT_TO_INCLUDE = [
  {
    title: "What you are trying to fix",
    body: "In your own words. The symptom is enough — you do not need to arrive with a diagnosis.",
  },
  {
    title: "What you have already tried",
    body: "And what happened. Knowing what did not work saves the first two weeks of any engagement.",
  },
  {
    title: "How you would know it worked",
    body: "A number, a deadline, or a decision you are trying to make. Anything that makes success checkable.",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-6 pb-16 pt-20 md:px-10 md:pb-20 md:pt-28">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal priority>
            <h1>
              Stop Guessing.
              <br />
              Start Scaling.
            </h1>
          </Reveal>
          <Reveal priority>
            <p className="mt-6 text-sm font-medium uppercase tracking-widest text-text-muted">
              Contact Us
            </p>
            <p className="mx-auto mt-2 max-w-md text-text-muted">
              Fill the form below and we&rsquo;ll respond promptly.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Form */}
      <section className="border-t border-line/20 px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-2">
          <Reveal priority>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-text-muted">
              Send us a message now
            </p>
            <h2 className="max-w-md">
              Serious growth demands serious conversations.
            </h2>
            <p className="mt-6 max-w-sm text-text-muted">
              We start with a focused discovery session to assess what&rsquo;s
              working, what&rsquo;s broken, and what to build next.
            </p>
            <p className="mt-6 max-w-sm text-text-muted">
              Would rather not use a form? Write to{" "}
              <a
                href="mailto:avi@exchangefour.com"
                className="underline underline-offset-4 transition-opacity hover:opacity-70"
              >
                avi@exchangefour.com
              </a>{" "}
              instead — it reaches the same people.
            </p>
          </Reveal>
          <Reveal priority>
            <ContactFormLazy />
          </Reveal>
        </div>
      </section>

      {/* What to include */}
      <section className="border-t border-line/20 px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-text-muted">
              Before you write
            </p>
            <h2 className="max-w-xl">What to put in your message.</h2>
            <p className="mt-6 max-w-2xl text-text-muted">
              There is one open field on the form, and what goes in it decides
              how useful the first reply is. Three things help most.
            </p>
          </Reveal>
          <dl className="mt-12 grid gap-10 md:grid-cols-3">
            {WHAT_TO_INCLUDE.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1}>
                <dt className="font-[family-name:var(--font-heading)] text-[1.375rem] leading-[1.25] font-medium">
                  {item.title}
                </dt>
                <dd className="mt-3 text-text-muted">{item.body}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* How engagements start */}
      <section className="border-t border-line/20 px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-text-muted">
              After you get in touch
            </p>
            <h2 className="max-w-xl">How engagements start.</h2>
          </Reveal>
          <ol className="mt-12 grid gap-10 md:grid-cols-2">
            {/* Reveal goes inside the <li>, not around it. An <ol> may only
                contain <li> children, and wrapping each one in Reveal's div put
                a <div> between them — axe reported it as list/listitem
                violations, and a screen reader stops announcing the item count
                and position. */}
            {PROCESS_STEPS.map((step, i) => (
              <li key={step.number} className="list-none">
                <Reveal delay={i * 0.05}>
                  <p className="text-sm tracking-[0.16em] uppercase text-accent">
                    {step.number}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-heading)] text-[1.375rem] leading-[1.25] font-medium">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[34rem] text-text-muted">
                    {step.description}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal>
            <p className="mt-12">
              <Link
                href="/about"
                className="underline underline-offset-4 transition-opacity hover:opacity-70"
              >
                More on how we work
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line/20 px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-text-muted">
              Common questions
            </p>
            <h2 className="max-w-xl">Asked before the first call.</h2>
          </Reveal>
          <dl className="mt-12 grid gap-10 md:grid-cols-2">
            {FAQ.map((item, i) => {
              const FaqLink = item.link?.href === "/services" ? "a" : Link;
              return (
                <Reveal key={item.q} delay={(i % 2) * 0.05}>
                  <dt className="font-[family-name:var(--font-heading)] text-[1.375rem] leading-[1.25] font-medium">
                    {item.q}
                  </dt>
                  <dd className="mt-3 max-w-[34rem] text-text-muted">
                    {item.a}
                    {item.link && (
                      <>
                        {" "}
                        <FaqLink
                          href={item.link.href}
                          className="underline underline-offset-4 transition-opacity hover:opacity-70"
                        >
                          {item.link.label}
                        </FaqLink>
                        .
                      </>
                    )}
                  </dd>
                </Reveal>
              );
            })}
          </dl>
        </div>
      </section>

      {/* Built from the same FAQ array as the markup above, so the two cannot
          disagree. Note that FAQ rich results were restricted to government and
          health sites in 2023, so this is here to describe the page to machines
          rather than to win a snippet. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          /* The payload is a local const, never user input, but `<` is escaped
             regardless so a stray "</script>" in future copy can never break
             out of the tag. */
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQ.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />

      <Footer />
    </>
  );
}
