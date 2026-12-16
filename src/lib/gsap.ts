"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { registerScrollDriver } from "./scrollDriver";

/* Runs on import rather than from getGsap(), so that reaching this module in a
   route's module graph is itself what installs the driver. SmoothScroll's
   effect fires before the page's own effects, so a driver looked up at effect
   time would still see the native fallback on a client transition into the
   homepage. Routes that never import this module never download GSAP. */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  // Expose globally, matching how CDN-loaded GSAP behaves (and how the
  // reference site ships it) so devtools/audits can introspect it.
  Object.assign(window, { gsap, ScrollTrigger });

  registerScrollDriver({
    start(tick) {
      // gsap.ticker reports seconds; Lenis wants milliseconds.
      const raf = (time: number) => tick(time * 1000);
      gsap.ticker.add(raf);
      // Long frames must not be swallowed, or Lenis and ScrollTrigger drift
      // apart on exactly the slow devices the scrub timings matter most on.
      gsap.ticker.lagSmoothing(0);
      return () => gsap.ticker.remove(raf);
    },
    onScroll: () => ScrollTrigger.update(),
    refresh() {
      // Lenis resets the viewport on navigation. GSAP can still have the
      // outgoing page's scroll position cached until the next scroll event.
      // Sync before refresh so it cannot restore the old footer offset.
      ScrollTrigger.getScrollFunc(window)(window.scrollY);
      ScrollTrigger.refresh();
    },
  });
}

export function getGsap() {
  return { gsap, ScrollTrigger };
}
