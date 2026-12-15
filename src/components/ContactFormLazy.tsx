"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

/**
 * Loads the contact form only once it is near the viewport.
 *
 * The form pulls zod, react-hook-form and the EmailJS client into one ~315KB
 * chunk, and it renders on 27 of the site's 32 pages — every case study, every
 * service page — where it sits below the fold. Every one of those pages was
 * downloading a form's validation stack before it could paint.
 *
 * `ssr: false` keeps it out of the server HTML. Nothing is lost: the form
 * already cannot work without JavaScript, since submission is a browser call to
 * EmailJS. The section heading and copy around it stay server-rendered.
 */
const ContactForm = dynamic(() => import("@/components/ContactForm"), { ssr: false });

/**
 * Holds the space the real form will occupy, so swapping it in shifts nothing.
 * Heights mirror the form's own fields: 48px inputs, a textarea of `rows`,
 * the consent row and the button.
 */
function FormPlaceholder({ compact }: { compact: boolean }) {
  const line = "w-full border-b border-current/20";
  return (
    <div className={compact ? "space-y-4" : "space-y-6"} aria-hidden="true">
      <div className={`${line} h-12`} />
      <div className={`${line} h-12`} />
      <div className={`${line} ${compact ? "h-[6.5rem]" : "h-[8.375rem]"}`} />
      <div className="h-5" />
      <div className="mt-2 h-[3.1875rem] w-[10.5rem] bg-current/10" />
    </div>
  );
}

export default function ContactFormLazy({ compact = false }: { compact?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Without an observer, load it immediately rather than never. Scheduled
    // rather than set inline so this stays out of the render pass.
    if (typeof IntersectionObserver === "undefined") {
      const timer = setTimeout(() => setVisible(true), 0);
      return () => clearTimeout(timer);
    }

    /* 300px of lead time so the chunk is fetched and parsed before the form is
       actually on screen — the visitor should never watch it appear. */
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        setVisible(true);
        observer.disconnect();
      },
      { rootMargin: "300px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="w-full max-w-md">
      {visible ? <ContactForm compact={compact} /> : <FormPlaceholder compact={compact} />}
    </div>
  );
}
