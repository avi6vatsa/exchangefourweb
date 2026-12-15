"use client";

import { useEffect, useRef, useState } from "react";

const PAGE_WIDTH = 816; // 8.5in at 96 dpi, the report's page width
const PAGE_HEIGHT = 1056; // initial viewport until the report loads

/**
 * Shows the report HTML in a sandboxed frame: no scripts can run in it (no allow-scripts), links
 * open in a new tab, and it scales down to the screen so phones see whole pages.
 * allow-same-origin only lets this page measure the frame's height; with scripts off, the frame
 * itself can do nothing with it.
 */
export default function ReportFrame({ html, title }: { html: string; title: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState(PAGE_HEIGHT);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / PAGE_WIDTH)));
    ro.observe(el);

    // The document element is at least as tall as the iframe. Measure the
    // content itself so a shorter report can shrink after a longer one.
    const iframe = frame.current;
    const content = new ResizeObserver(() => {
      const body = iframe?.contentDocument?.body;
      if (body?.scrollHeight) setHeight(body.scrollHeight);
    });
    function observeReport() {
      content.disconnect();
      const body = iframe?.contentDocument?.body;
      if (body) content.observe(body);
    }
    iframe?.addEventListener("load", observeReport);
    observeReport();
    return () => {
      iframe?.removeEventListener("load", observeReport);
      ro.disconnect();
      content.disconnect();
    };
  }, []);

  const srcDoc = html.replace("<head>", '<head><base target="_blank">');

  return (
    <div ref={wrap} className="mx-auto w-full max-w-[816px] overflow-hidden" style={{ height: height * scale }}>
      <iframe
        ref={frame}
        title={title}
        srcDoc={srcDoc}
        sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        style={{ width: PAGE_WIDTH, height, border: 0, transform: `scale(${scale})`, transformOrigin: "top left" }}
      />
    </div>
  );
}
