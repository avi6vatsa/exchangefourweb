import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import Footer from "@/components/Footer";
import ContactCta from "@/components/ContactCta";
import { TEAM, PROCESS_STEPS, DIRECTION_TIMELINE, initials } from "@/lib/content";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About | Exchange Four Agency",
  description:
    "Exchange Four brings strategic leadership, revenue intelligence, and operational discipline under one roof.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-6 pb-20 pt-20 md:px-10 md:pb-28 md:pt-28">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal priority>
            <h1>Meet the people behind the work</h1>
          </Reveal>
        </div>
      </section>

      {/* Intro statement */}
      <section className="border-t border-line/20 px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
          <Reveal priority>
            {/* Not an <h2>. The reference carries this as bold text inside a
                paragraph, so promoting it added a heading the original does not
                have. Kept visually prominent, but out of the heading outline. */}
            <p className="text-3xl leading-[1.1] font-medium tracking-[-0.02em] md:text-4xl">
              <strong className="font-medium">
                Agencies specialize. We integrate.
              </strong>
            </p>
          </Reveal>
          <Reveal priority>
            <p className="text-lg text-text-muted">
              Exchange Four was built on the belief that marketing works best
              when commercial thinking and creative strategy are aligned from
              day one. Exchange Four brings strategic leadership, revenue
              intelligence, and operational discipline under one roof,
              functioning as your fully integrated, on-demand growth engine.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Team */}
      <section className="border-t border-line/20 px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            {/* Same as above — bold lead-in on the reference, not a heading.
                It reads as the introduction to the team grid below it. */}
            <p className="max-w-2xl text-3xl leading-[1.1] font-medium tracking-[-0.02em] md:text-4xl">
              <strong className="font-medium">
                Meet your marketing leadership team.
              </strong>
            </p>
          </Reveal>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.1}>
                <div className="group border border-line/20 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-line/60 hover:shadow-lg hover:shadow-line/10">
                  <div className="mb-6 aspect-square w-full overflow-hidden bg-gradient-to-br from-line/20 to-accent/10 transition-transform duration-500 group-hover:scale-[1.02]">
                    {member.image ? (
                      /* Plain <img>: these are static files under /public and the
                         card fixes the aspect ratio, so next/image adds nothing
                         here. Matches how TopBar loads the logo. */
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={member.image}
                        alt={member.name}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      /* Initials rather than an empty box, so a card without a
                         photo reads as designed instead of broken. */
                      <span
                        aria-hidden="true"
                        className="flex h-full w-full items-center justify-center font-[family-name:var(--font-heading)] text-5xl font-medium tracking-[0.02em] text-text-muted/40 select-none"
                      >
                        {initials(member.name)}
                      </span>
                    )}
                  </div>
                  <p className="text-lg font-medium">{member.name}</p>
                  <p className="text-sm text-text-muted">{member.title}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-line/20 px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-text-muted">
              Our Process
            </p>
            <h2 className="max-w-2xl">
              Marketing strategy, execution, and long-term growth.
            </h2>
            <p className="mt-6 max-w-xl text-text-muted">
              We build long-term relationships with our clients based on
              mutual trust and measurable success.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-px overflow-hidden bg-line/20 md:grid-cols-2">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.number} delay={(i % 2) * 0.1} className="bg-bg">
                <div className="group flex h-full flex-col gap-4 p-10 transition-colors duration-300 hover:bg-bg-dark hover:text-text-on-dark">
                  <span className="text-sm font-medium text-text-muted transition-colors duration-300 group-hover:text-text-muted-on-dark">
                    {step.number}
                  </span>
                  <h3 className="text-xl">{step.title}</h3>
                  <p className="text-sm text-text-muted transition-colors duration-300 group-hover:text-text-muted-on-dark">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Direction / Timeline (dark section) */}
      <section className="bg-bg-dark px-6 py-24 text-text-on-dark md:px-10 md:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-text-muted-on-dark">
              Our Direction
            </p>
            <h2 className="max-w-2xl">
              The future doesn&rsquo;t wait, and neither do we...
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {DIRECTION_TIMELINE.map((item, i) => (
              <Reveal key={item.label} delay={i * 0.1}>
                <div className="border-t border-white/20 pt-6 transition-colors duration-300 hover:border-white/50">
                  <p className="mb-4 text-sm font-medium uppercase tracking-widest text-text-muted-on-dark">
                    {item.label}
                  </p>
                  <p className="text-text-muted-on-dark">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Reference /about closes with this section, before the footer. */}
      <ContactCta />

      <Footer />
    </>
  );
}
