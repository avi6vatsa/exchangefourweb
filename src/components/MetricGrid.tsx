import type { Metric } from "@/content/case-studies";

/**
 * The four-up figure grid from the decks' results pages.
 *
 * Values run long ("110,006,065", "$55,869.73"), so the figure is allowed to
 * shrink rather than overflow — `body` is `overflow-x: clip` site-wide, and a
 * number that pushes past the viewport would simply be cut off with no way to
 * reach it.
 */
export default function MetricGrid({ metrics }: { metrics: Metric[] }) {
  if (!metrics.length) return null;

  return (
    <dl className="grid grid-cols-1 gap-px border border-line/30 bg-line/30 sm:grid-cols-2">
      {metrics.map((metric) => (
        <div key={`${metric.value}-${metric.label}`} className="bg-bg px-6 py-7">
          <dt className="font-[family-name:var(--font-heading)] text-[clamp(1.75rem,4vw,2.5rem)] leading-none font-medium break-words">
            {metric.value}
          </dt>
          <dd className="mt-3 text-[0.875rem] leading-[1.4] text-text-muted">
            {metric.label}
          </dd>
        </div>
      ))}
    </dl>
  );
}
