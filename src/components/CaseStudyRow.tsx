import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/content/case-studies";

/**
 * One row on the case studies index.
 *
 * Only 10 of the 23 studies have a screenshot in the source decks, so the image
 * is optional and the row has to read as finished without one. The key-result
 * figure takes that slot instead — a large "4,545%" carries more than a generic
 * placeholder would, and it is the number the client actually cares about.
 */
export default function CaseStudyRow({ study }: { study: CaseStudy }) {
  return (
    <li className="border-b border-line/30">
      <Link
        href={`/case-studies/${study.slug}`}
        className="group grid gap-6 py-8 transition-opacity hover:opacity-80 md:grid-cols-[16rem_1fr] md:items-start md:gap-10"
      >
        {study.image ? (
          <div className="relative aspect-[3/2] w-full overflow-hidden bg-line/10">
            <Image
              src={study.image}
              alt=""
              fill
              /* The row is inside the page's 2rem gutters, so below 768px the
                 slot is 100vw - 4rem, not 100vw — measured 311px at a 375
                 viewport and 350px at 414. Claiming the full width made Next
                 pick the next variant up on every device: w=750 where 640 was
                 enough at 2x (38KB vs 28KB), w=1920 at 3x, and w=640 for a
                 256px slot on a 1x desktop where 384 covers it (35KB vs 15KB).
                 Same pixels per device, fewer bytes. */
              sizes="(min-width: 768px) 16rem, calc(100vw - 4rem)"
              className="object-cover"
            />
          </div>
        ) : (
          <div className="flex aspect-[3/2] w-full flex-col justify-center border border-line/30 px-5">
            <span className="font-[family-name:var(--font-heading)] text-[2.25rem] leading-none font-medium">
              {study.keyResult.value}
            </span>
            <span className="mt-2 text-[0.8125rem] leading-[1.3] text-text-muted">
              {study.keyResult.label}
            </span>
          </div>
        )}

        <div>
          <p className="text-[0.75rem] tracking-[0.16em] uppercase text-accent">
            {study.service}
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-heading)] text-[1.75rem] leading-[1.1] font-medium md:text-[2rem]">
            {study.client}
          </h2>
          <p className="mt-3 max-w-[38rem] text-[1rem] leading-[1.45] text-text-muted">
            {study.headline}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.8125rem] text-text-muted">
            <span className="tracking-[0.08em] uppercase">{study.industry}</span>
            <span className="flex items-center gap-2 font-medium text-text">
              See the details
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 18 18"
                fill="none"
                className="transition-transform group-hover:translate-x-1"
              >
                <path
                  d="M3.75 9h10.5M9.75 4.5 14.25 9l-4.5 4.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="square"
                />
              </svg>
            </span>
          </div>
        </div>
      </Link>
    </li>
  );
}
