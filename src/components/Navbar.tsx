"use client";

import Link from "next/link";
import { SERVICE_LINKS } from "@/lib/serviceLinks";
import { getLenis, HOME_SHORTCUTS, scrollToHomeSection } from "@/lib/homeNavigation";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case studies" },
  // Not in the reference site's nav — added so the new content section is
  // reachable at all. Remove this line if you want strict nav parity.
  { href: "/blog", label: "Insights" },
];

const MENU_LINKS = [...NAV_LINKS, { href: "/contact", label: "Contact us" }];

/**
 * Routes whose bundle reaches GSAP: the homepage for its scroll timelines,
 * /services for the rotating diagram. They share one 111KB chunk, so a prefetch
 * of either downloads it. Keep this in step with what actually imports
 * lib/gsap.ts — if a third route starts animating, add it here or that chunk
 * quietly returns to every page.
 */
const GSAP_ROUTES = new Set(["/", "/services"]);

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  const shortcutTarget = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const lenis = getLenis();
    const resume = lenis && !lenis.isStopped;
    if (resume) lenis.stop();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      if (resume) lenis.start();
    };
  }, [open]);

  /**
   * Keyboard behaviour for the open menu: Escape closes it, and Tab cycles
   * within it.
   *
   * The panel covers the page but does not contain the page, so without a trap
   * Tab walks straight out of it and into links the visitor cannot see — with
   * the focus ring going somewhere off screen. The hamburger is deliberately
   * part of the cycle: while the menu is open it is the close button, and
   * excluding it would leave Escape as the only way out.
   */
  useEffect(() => {
    if (!open) return;

    const focusable = () => {
      const inPanel = panelRef.current
        ? Array.from(
            panelRef.current.querySelectorAll<HTMLElement>("a[href], summary, button:not([disabled])"),
          ).filter((el) => !el.closest("details:not([open])") || el.matches("summary"))
        : [];
      return buttonRef.current ? [buttonRef.current, ...inPanel] : inPanel;
    };

    if (panelRef.current) {
      panelRef.current.scrollTop = 0;
      const services = panelRef.current.querySelector("details");
      if (services) services.open = false;
    }
    focusable()[1]?.focus({ preventScroll: true });

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const items = focusable();
      if (items.length < 2) return;

      const index = items.indexOf(document.activeElement as HTMLElement);
      const next = event.shiftKey ? index - 1 : index + 1;

      if (index === -1 || next < 0 || next >= items.length) {
        event.preventDefault();
        items[event.shiftKey ? items.length - 1 : 0].focus();
      }
    }

    // Header controls remain visible above the panel on every page.
    function onHeaderClick(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest(".mast, .topb")) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onHeaderClick);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onHeaderClick);
    };
  }, [open]);

  // After a shortcut, Tab should continue inside the selected section.
  // Dismissing the menu without choosing a section returns to the toggle.
  useEffect(() => {
    if (wasOpen.current && !open) {
      (shortcutTarget.current ?? buttonRef.current)?.focus({ preventScroll: true });
      shortcutTarget.current = null;
    }
    wasOpen.current = open;
  }, [open]);


  return (
    <header className="navbar_component pointer-events-none fixed top-0 right-0 left-0 z-[95]">
      {/* Just a hamburger. The reference has no inline nav links, and the
          wordmark that would sit opposite is commented out in its markup — so
          the empty .nav_title_heading slot below is all that belongs there.
          The logo and CTA live in TopBar (.topb), which floats above this. */}
      <div className="navbar flex items-center justify-between">
        <button
          ref={buttonRef}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((v) => !v)}
          className="menu-button left pointer-events-auto relative z-10 flex h-10 w-10 flex-col items-center justify-center gap-1.5"
        >
          <span
            aria-hidden="true"
            className={`menu-icon2_line-top block h-[1.5px] w-6 bg-text transition-transform duration-300 ${
              open ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            aria-hidden="true"
            className={`menu-icon2_line-bottom block h-[1.5px] w-6 bg-text transition-transform duration-300 ${
              open ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>

        <div className="nav_title_heading" />
      </div>

      {/* Always in the DOM, hidden by CSS — which is what the reference does,
          and the reason matters: mounted only when open, these links appear in
          no server HTML at all, so a crawler never sees that the site has an
          About, Services or Case studies page. The sitemap still gets them
          indexed, but nothing on any page points at them.

          Animated with CSS rather than framer-motion so the panel cannot get
          stuck mid-transition if requestAnimationFrame is throttled, and so
          there is nothing to unmount on a route change — the exact shape of
          problem behind the earlier navigation crash. `visibility` is what
          hides it, delayed by the fade length so the exit is not cut off. */}
      <div
        ref={panelRef}
        data-lenis-prevent=""
        id={menuId}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        inert={!open}
        className={`menu_panel${open ? " is-open" : ""} fixed inset-0 top-[65px] z-[110] flex flex-col justify-between bg-bg-dark px-8 py-12 text-text-on-dark`}
      >
        <nav aria-label="Primary" className="flex flex-col gap-6">
          {MENU_LINKS.map((link, i) => (
            <div
              key={link.href}
              className="menu_link_wrapper"
              style={{ "--menu-index": i } as React.CSSProperties}
            >
              {link.href === "/services" ? (
                <details className="service-branch">
                  <summary>Services</summary>
                  <Link
                    href="/services"
                    prefetch={false}
                    aria-current={pathname === "/services" ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    All services
                  </Link>
                  {/* Standalone service documents require a full navigation. */}
                  {SERVICE_LINKS.map((service) => (
                    <a key={service.href} href={service.href} onClick={() => setOpen(false)}>
                      {service.label}
                    </a>
                  ))}
                </details>
              ) : (
                <Link
                  href={link.href}
                  /* This panel stays mounted (hidden, not unmounted), so its
                     links are in the viewport geometrically and prefetch on every
                     page. Both GSAP routes share one 111KB chunk, so prefetching
                     either pulled it site-wide — after load, so it never cost
                     LCP, but it is bytes nobody on that page executes and
                     Lighthouse counts them as unused JavaScript. Suppressing only
                     "/" was not enough: the Services link fetched the same
                     chunk. */
                  prefetch={GSAP_ROUTES.has(link.href) ? false : undefined}
                  onClick={() => {
                    setOpen(false);
                    if (pathname === "/" && link.href === "/") {
                      scrollToHomeSection("top");
                    }
                  }}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={`text-4xl font-medium transition-colors ${
                    pathname === link.href
                      ? "text-white"
                      : "text-text-muted-on-dark hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              )}
            </div>
          ))}
        </nav>
        {pathname === "/" && (
          <nav aria-label="Homepage sections" className="home-shortcuts">
            <span>On this page</span>
            {HOME_SHORTCUTS.map(({ id, label }) => (
              <button
                type="button"
                key={id}
                data-section={id}
                onClick={() => {
                  shortcutTarget.current = scrollToHomeSection(id);
                  setOpen(false);
                }}
              >
                {id === "services" ? "Services demo" : label}
              </button>
            ))}
          </nav>
        )}
        <a
          href="mailto:avi@exchangefour.com"
          className="text-sm text-text-muted-on-dark"
        >
          avi@exchangefour.com
        </a>
      </div>
    </header>
  );
}
