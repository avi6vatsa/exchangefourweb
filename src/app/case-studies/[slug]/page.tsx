import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ContactCta from "@/components/ContactCta";
import Footer from "@/components/Footer";
import MetricGrid from "@/components/MetricGrid";
import { CASE_STUDIES, getCaseStudy } from "@/content/case-studies";
import {
  CASE_STUDY_META,
  CLIENT_NOTES,
  DISCIPLINE_NOTES,
  disciplineFor,
} from "@/content/case-study-notes";

/* Content ships with the build, so these prerender. Unlike /blog — which is
   force-dynamic because the SEO pipeline publishes into it without a deploy —
   nothing changes a case study except an edit to the repo. */
export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata(
  { params }: PageProps<"/case-studies/[slug]">,
): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Not found | Exchange Four Agency" };

  /* Hand-written search copy where it exists, falling back to the derived form
     so a new study is never left without a title. The fallback runs long on
     purpose-built client names — see CASE_STUDY_META for why a template cannot
     hold the length. */
  const meta = CASE_STUDY_META[study.slug];
  const title = meta
    ? `${meta.title} | Exchange Four Agency`
    : `${study.client} — ${study.service} | Exchange Four Agency`;
  const description = meta?.description ?? study.intro;

  return {
    title,
    description,
    alternates: { canonical: `/case-studies/${study.slug}` },
    openGraph: {
      /* Social cards are not truncated the way search results are, so these
         keep the fuller headline rather than the clipped search title. */
      title: `${study.client} — ${study.headline}`,
      description,
      type: "article",
      url: `/case-studies/${study.slug}`,
      images: study.image ? [study.image] : undefined,
    },
  };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-14">
      <h2 className="text-[0.75rem] tracking-[0.16em] uppercase text-accent">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/case-studies/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const note = CLIENT_NOTES[study.slug];
  const disciplineKey = disciplineFor(study.service);
  const discipline = disciplineKey ? DISCIPLINE_NOTES[disciplineKey] : null;

  // Neighbours in deck order, wrapping round, so every study has two.
  const others = CASE_STUDIES.filter((c) => c.slug !== study.slug);
  const start = CASE_STUDIES.findIndex((c) => c.slug === study.slug);
  const related = [0, 1].map((i) => others[(start + i) % others.length]);

  return (
    <>
      <article className="px-8 pt-24 pb-20 lg:px-16 lg:pt-32">
        <div className="mx-auto w-full max-w-[52rem]">
          <Link
            href="/case-studies"
            className="text-[0.75rem] tracking-[0.16em] uppercase text-accent transition-opacity hover:opacity-70"
          >
            ← Case studies
          </Link>

          <header className="mt-8">
            <p className="text-[0.75rem] tracking-[0.16em] uppercase text-text-muted">
              {study.industry} · {study.service}
            </p>
            <h1 className="heading-style-h2 mt-4">{study.client}</h1>
            <p className="mt-5 max-w-[40rem] font-[family-name:var(--font-heading)] text-[1.5rem] leading-[1.2] font-medium md:text-[1.75rem]">
              {study.headline}
            </p>
            {/* Not linked when the client's site is gone — four of these have
                no DNS record or answer 410, and a dead link from a credibility
                page costs more than the missing link does. The domain still
                shows, because it records who the work was for. */}
            {study.domain &&
              (study.domainInactive ? (
                <p className="mt-5 text-[0.875rem] text-text-muted">{study.domain}</p>
              ) : (
                <a
                  href={`https://${study.domain}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-block text-[0.875rem] text-text-muted underline underline-offset-4 transition-opacity hover:opacity-70"
                >
                  {study.domain}
                </a>
              ))}
          </header>

          {study.image && (
            <div className="relative mt-12 aspect-[3/2] w-full overflow-hidden bg-line/10">
              <Image
                src={study.image}
                alt={`${study.client} — work produced by Exchange Four`}
                fill
                /* Same 4rem of page gutter as the index rows: the slot is
                   311px at a 375 viewport, not 375px. */
                sizes="(min-width: 1024px) 52rem, calc(100vw - 4rem)"
                className="object-cover"
                priority
              />
            </div>
          )}

          <div className="mt-12">
            <MetricGrid metrics={study.metrics} />
          </div>

          <Section title="Background">
            <p className="text-[1.0625rem] leading-[1.55] text-text-muted">{study.intro}</p>
          </Section>

          {/* The client in its own words. Attributed visibly, and dated when it
              comes from an archived copy, because several of these businesses
              no longer have a live site. */}
          {note?.about && (
            <Section title={`About ${study.client}`}>
              <p className="text-[1.0625rem] leading-[1.55] text-text-muted">{note.about}</p>
              {/* Full-strength muted below, not /70: at 70% this measured
                  3.16:1 against the page background, under the 4.5:1 minimum
                  for text this size. */}
              {note.aboutSource && (
                <p className="mt-3 text-[0.8125rem] text-text-muted">
                  Source: {note.aboutSource.label}
                  {note.aboutSource.archivedYear
                    ? ` (archived ${note.aboutSource.archivedYear})`
                    : ""}
                </p>
              )}
            </Section>
          )}

          {study.challenge.length > 0 && (
            <Section title="The challenge">
              <ul className="space-y-3">
                {study.challenge.map((item) => (
                  <li key={item} className="flex gap-3 text-[1.0625rem] leading-[1.5]">
                    <span aria-hidden="true" className="mt-[0.6em] h-px w-4 shrink-0 bg-line" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {study.quote && (
            <blockquote className="mt-14 border-l border-line/60 pl-6">
              <p className="font-[family-name:var(--font-heading)] text-[1.375rem] leading-[1.35] font-medium">
                &ldquo;{study.quote.text}&rdquo;
              </p>
              {study.quote.attribution && (
                <footer className="mt-4 text-[0.875rem] text-text-muted">
                  — {study.quote.attribution}
                </footer>
              )}
            </blockquote>
          )}

          {study.solution.length > 0 && (
            <Section title="The approach">
              <ol className="space-y-4">
                {study.solution.map((item, i) => (
                  <li key={item} className="flex gap-4 text-[1.0625rem] leading-[1.5]">
                    <span className="w-6 shrink-0 font-[family-name:var(--font-heading)] text-text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </Section>
          )}

          {/* What the discipline involves. Written per discipline, not per
              client, so the 23 pages are not near-copies of one another. */}
          {discipline && (
            <Section title={discipline.title}>
              <p className="text-[1.0625rem] leading-[1.55] text-text-muted">{discipline.text}</p>
            </Section>
          )}

          {/* How to read the headline figure, with any benchmark cited. */}
          {note?.reading && (
            <Section title="Reading the numbers">
              <p className="text-[1.0625rem] leading-[1.55] text-text-muted">{note.reading.text}</p>
              {note.reading.links.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {note.reading.links.map((link) => (
                    <li key={link.url} className="text-[0.8125rem] text-text-muted">
                      Source:{" "}
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="text-accent underline underline-offset-4 transition-opacity hover:opacity-70"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </Section>
          )}

          {study.extras?.map((extra) => (
            <Section key={extra.title} title={extra.title}>
              <ul className="space-y-3">
                {extra.items.map((item) => (
                  <li key={item} className="text-[1.0625rem] leading-[1.5]">
                    {item}
                  </li>
                ))}
              </ul>
            </Section>
          ))}

          {note?.relatedReading?.length ? (
            <Section title="Related reading">
              <ul className="space-y-3">
                {note.relatedReading.map((article) => (
                  <li key={article.slug}>
                    <Link
                      href={`/blog/${article.slug}`}
                      className="text-[1.0625rem] leading-[1.4] underline underline-offset-4 transition-opacity hover:opacity-70"
                    >
                      {article.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </Section>
          ) : null}

          <Section title="Campaign summary">
            <dl className="grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2">
              {[
                ["Client", study.client],
                ["Industry", study.industry],
                ["Service", study.service],
                ["Website", study.domain ?? "—"],
              ].map(([term, value]) => (
                <div key={term} className="border-t border-line/30 pt-3">
                  <dt className="text-[0.75rem] tracking-[0.12em] uppercase text-text-muted">
                    {term}
                  </dt>
                  <dd className="mt-1 text-[1rem]">{value}</dd>
                </div>
              ))}
            </dl>
          </Section>
        </div>
      </article>

      <section className="border-t border-line/30 px-8 py-20 lg:px-16">
        <div className="mx-auto w-full max-w-[80rem]">
          <h2 className="heading-style-h2 max-w-[34rem] text-[2rem] md:text-[2.5rem]">
            You might want to see how we did this too&hellip;
          </h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-2">
            {related.map((other) => (
              <li key={other.slug} className="border-t border-line/30 pt-6">
                <Link
                  href={`/case-studies/${other.slug}`}
                  className="group block transition-opacity hover:opacity-70"
                >
                  <p className="text-[0.75rem] tracking-[0.16em] uppercase text-accent">
                    {other.service}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-heading)] text-[1.5rem] leading-[1.15] font-medium">
                    {other.client}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] text-text-muted">{other.headline}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCta />
      <Footer />
    </>
  );
}
