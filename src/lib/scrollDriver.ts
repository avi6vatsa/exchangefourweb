"use client";

/**
 * Who ticks Lenis, and who gets told when it scrolls.
 *
 * Lenis has to be driven by something every frame. On the homepage and
 * /services that something must be `gsap.ticker`, so ScrollTrigger and Lenis
 * can never disagree about the scroll position mid-frame — every scrub timing
 * on the homepage was authored against that. The other thirty routes have no
 * scroll-linked animation at all, and a plain rAF loop drives Lenis just as
 * well.
 *
 * The point of the indirection is that this module does not import GSAP.
 * SmoothScroll and RouteScrollReset mount in the root layout, so whatever they
 * import ships on every route — that is how GSAP + ScrollTrigger ended up on
 * the privacy policy page. GSAP registers itself here from its own module body
 * instead, which means registration happens while a route's module graph is
 * being evaluated: strictly before any effect runs, so there is no ordering
 * race with SmoothScroll's effect.
 */

export type ScrollDriver = {
  /**
   * Begins ticking. `tick` takes a millisecond timestamp, which is what Lenis
   * expects. Returns a function that stops the loop.
   */
  start(tick: (timeMs: number) => void): () => void;
  /** Called on every Lenis scroll event. */
  onScroll(): void;
  /** Re-measure anything scroll-linked. */
  refresh(): void;
};

/** Routes with no scroll timelines: a bare rAF loop is all Lenis needs. */
const nativeDriver: ScrollDriver = {
  start(tick) {
    let frame = requestAnimationFrame(function loop(time) {
      tick(time);
      frame = requestAnimationFrame(loop);
    });
    return () => cancelAnimationFrame(frame);
  },
  onScroll() {},
  refresh() {},
};

let current: ScrollDriver = nativeDriver;
const subscribers = new Set<() => void>();

export function registerScrollDriver(driver: ScrollDriver) {
  if (current === driver) return;
  current = driver;
  for (const notify of subscribers) notify();
}

export function getScrollDriver(): ScrollDriver {
  return current;
}

/** Server snapshot for useSyncExternalStore — nothing is ticked during SSR. */
export function getServerScrollDriver(): ScrollDriver {
  return nativeDriver;
}

export function subscribeScrollDriver(onChange: () => void) {
  subscribers.add(onChange);
  return () => {
    subscribers.delete(onChange);
  };
}
