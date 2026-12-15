"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Fade-and-rise on scroll into view.
 *
 * Was framer-motion's `whileInView`, which was the library's only remaining use
 * in the codebase — roughly 340KB of client JavaScript for one fade. The same
 * effect is an IntersectionObserver and a CSS transition, so the dependency is
 * gone entirely.
 *
 * Timing, distance and easing are unchanged from the framer version: 48px rise,
 * 0.98 scale, 0.8s on cubic-bezier(0.22, 1, 0.36, 1), triggering once when the
 * element is 10% inside the viewport.
 *
 * `priority` renders a block already revealed, from the server. Use it for
 * anything inside the first screen. Those blocks are visible before a scroll
 * ever happens, so an observer gains nothing — but it costs a great deal: an
 * element sitting at `opacity: 0` is not a valid Largest Contentful Paint
 * candidate, so hiding above-the-fold text until the bundle downloads, parses,
 * runs and fires the observer pushes LCP out to whenever that finishes. Under
 * 4x CPU and Slow 4G that measured 4304-4940ms on /about, /services and
 * /contact against a 1588-1820ms FCP — Google's "poor" band — while every
 * route whose largest element was not wrapped in a Reveal scored a gap of zero.
 */
export default function Reveal({
  children,
  delay = 0,
  className,
  priority = false,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Already revealed in the server HTML; there is nothing to wait for.
    if (priority) return;

    const el = ref.current;
    if (!el) return;

    // No observer (very old browsers, some crawlers): show it rather than
    // leaving the page blank.
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("reveal--in");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("reveal--in");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "-10% 0px -10% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [priority]);

  // A priority block ships in its end state, so the transition never plays and
  // the stagger delay would only hold up the largest element on the page.
  const classes = ["reveal", priority && "reveal--in", className].filter(Boolean).join(" ");

  return (
    <div
      ref={ref}
      className={classes}
      style={
        delay && !priority
          ? ({ "--reveal-delay": `${delay}s` } as CSSProperties)
          : undefined
      }
    >
      {children}
    </div>
  );
}
