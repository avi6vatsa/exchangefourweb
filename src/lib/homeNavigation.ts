import type Lenis from "lenis";

// Both the inline navigation and the small-screen menu use the same targets.
export const HOME_SHORTCUTS = [
  { id: "services", label: "Services" },
  { id: "journey", label: "How it works" },
  { id: "industries", label: "Industries" },
  { id: "software", label: "Software" },
  { id: "results", label: "Results" },
];

export function getLenis() {
  return (window as Window & { __lenis?: Lenis }).__lenis;
}

export function scrollToHomeSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return null;
  const lenis = getLenis();
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(target, { immediate: true, force: true, offset: -70 });
  } else {
    target.scrollIntoView();
  }
  return target;
}
