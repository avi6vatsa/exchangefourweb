"use client";

import { useHomeTimelines } from "@/lib/useHomeTimelines";
import { useGlitch } from "@/lib/useGlitch";

/**
 * Renders nothing — it only owns the homepage's scroll sequence and the glitch
 * flicker. Kept as a component so the sections and the circle overlay can both
 * stay server-rendered.
 */
export default function HomeAnimation() {
  /* The `homepage_body` body class used to be added here. Both rules that read
     it affect layout, so adding it after hydration shifted the hero — they now
     key on `body:has(.circle-section)` in circle.css, which the server HTML
     already satisfies. The scroll timelines still add their own phase classes
     (dark, red, dark-nav); those are genuinely dynamic. */
  useHomeTimelines();
  useGlitch();
  return null;
}
