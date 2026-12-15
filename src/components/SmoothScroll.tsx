"use client";

import { useEffect, useSyncExternalStore } from "react";
import Lenis from "lenis";
import {
  getScrollDriver,
  getServerScrollDriver,
  subscribeScrollDriver,
} from "@/lib/scrollDriver";

/** Exposed for debugging and for the page-audit tooling to introspect. */
type LenisWindow = Window & { __lenis?: Lenis };

/**
 * Lenis inertial scrolling on every route, ticked by whichever driver the
 * current route registered: gsap.ticker where there are scroll timelines, a
 * plain rAF loop everywhere else. See lib/scrollDriver.ts for why the choice is
 * made through a registry — this component mounts in the root layout, so
 * anything it imports is downloaded by all 32 routes, and GSAP is 43KB gzipped
 * that only two of them use.
 */
export default function SmoothScroll() {
  const driver = useSyncExternalStore(
    subscribeScrollDriver,
    getScrollDriver,
    getServerScrollDriver,
  );

  useEffect(() => {
    // The browser restoring a mid-page scroll position would fire the scroll
    // timelines out of order on reload.
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }

    const lenis = new Lenis();
    (window as LenisWindow).__lenis = lenis;

    const onScroll = () => driver.onScroll();
    lenis.on("scroll", onScroll);

    const stop = driver.start((timeMs) => lenis.raf(timeMs));

    const forceScrollToTop = () => {
      lenis.scrollTo(0, { immediate: true });
      driver.refresh();
    };
    forceScrollToTop();

    window.addEventListener("load", forceScrollToTop);
    window.addEventListener("pageshow", forceScrollToTop);

    return () => {
      window.removeEventListener("load", forceScrollToTop);
      window.removeEventListener("pageshow", forceScrollToTop);
      stop();
      lenis.off("scroll", onScroll);
      lenis.destroy();
      delete (window as LenisWindow).__lenis;
    };
    /* Re-runs only when a route swaps the driver in, which happens at most once
       per session — the first client transition into an animated route. Lenis
       is rebuilt at that moment, which is safe because the same navigation
       resets scroll to the top anyway. */
  }, [driver]);

  return null;
}
