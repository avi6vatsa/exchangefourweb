import type { Metadata } from "next";
import { SERVICE_LINKS } from "@/lib/serviceLinks";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import Footer from "@/components/Footer";
import ContactCta from "@/components/ContactCta";
import RotatingDiagram from "@/components/services/RotatingDiagram";
import { VALUE_PROPS, TESTIMONIALS_SERVICES } from "@/lib/content";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Services | Exchange Four Agency",
  description:
    "360° marketing coverage under one roof — strategy, execution, and optimization from one accountable growth team.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-6 pb-20 pt-20 md:px-10 md:pb-28 md:pt-28">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal priority>
            <h1>Commercial Intelligence x Measurable Results.</h1>
          </Reveal>
          <Reveal priority>
            <p className="mx-auto mt-6 max-w-xl text-lg text-text-muted">
              We unite strategy, execution, automation, and analytics under
              one roof — connecting vision with accountability and turning
              ideas into results you can measure.
            </p>
          </Reveal>
          <Reveal priority>
            <div className="mt-10 flex justify-center">
              <Button href="/contact">Get in touch</Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services grid */}
      <section className="border-t border-line/20 px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-text-muted">
              Our Services
            </p>
            <h2 className="max-w-2xl">
              360° Marketing Coverage Under One Roof.
            </h2>
            <p className="mt-6 max-w-xl text-text-muted">
              Leading companies partner with Exchange Four for fully
              integrated strategy, execution, and optimization — all from one
              accountable growth team.
            </p>
          </Reveal>

          <nav aria-label="AI services" className="mt-10 grid gap-6 md:grid-cols-3">
            {SERVICE_LINKS.map(({ href, label, description }) => (
              <a key={href} href={href} className="group border-t border-line/20 py-4">
                <span className="flex items-center justify-between text-xl font-medium">
                  {label}
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </span>
                <span className="mt-2 block text-text-muted">{description}</span>
              </a>
            ))}
          </nav>
          <div className="mt-16">
            <RotatingDiagram />
          </div>
        </div>
      </section>

      {/* Value Prop */}
      <section className="border-t border-line/20 px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-text-muted">
              Our Value Prop
            </p>
            <h2 className="max-w-2xl">
              Strategy, execution, and long-term growth.
            </h2>
            <p className="mt-6 max-w-xl text-text-muted">
              We build long-term partnerships with our clients grounded in
              mutual accountability and shared success.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {VALUE_PROPS.map((item, i) => (
              <Reveal key={item.number} delay={i * 0.1}>
                <div className="border-t border-line/30 pt-6 transition-colors duration-300 hover:border-line">
                  {/* Number lives inside the heading, as the reference has it —
                      not as a separate element above it. */}
                  <h3 className="text-xl">
                    <span className="text-text-muted">{item.number}</span>{" "}
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-text-muted">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="border-t border-line/20 px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-text-muted">
              Reviews
            </p>
            <h2 className="max-w-2xl">Proven business investment</h2>
            <p className="mt-6 max-w-xl text-text-muted">
              Build a brand that resonates, differentiates, and drives action.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS_SERVICES.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1}>
                <div className="flex h-full flex-col justify-between gap-8 border border-line/20 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-line/60 hover:shadow-lg hover:shadow-line/10">
                  <p className="text-lg leading-snug">&ldquo;{t.quote}&rdquo;</p>
                  <div className="text-sm text-text-muted">
                    <p className="font-medium text-text">{t.name}</p>
                    <p>{t.title}</p>
                    <p>{t.company}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Reference /services closes with this section, before the footer. */}
      <ContactCta />

      <Footer />
    </>
  );
}
