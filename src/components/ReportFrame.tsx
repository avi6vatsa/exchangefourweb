"use client";

import { useEffect, useRef, useState } from "react";

const PAGE_WIDTH = 816; // 8.5in at 96 dpi, the report's page width
const PAGE_HEIGHT = 1056;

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
  const [height, setHeight] = useState(PAGE_HEIGHT * 13);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / PAGE_WIDTH)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  function measure() {
    const doc = frame.current?.contentDocument;
    if (doc) setHeight(doc.documentElement.scrollHeight);
  }

  const srcDoc = html.replace("<head>", '<head><base target="_blank">');

  return (
    <div ref={wrap} className="mx-auto w-full max-w-[816px] overflow-hidden" style={{ height: height * scale }}>
      <iframe
        ref={frame}
        title={title}
        srcDoc={srcDoc}
        onLoad={measure}
        sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        style={{ width: PAGE_WIDTH, height, border: 0, transform: `scale(${scale})`, transformOrigin: "top left" }}
      />
    </div>
  );
}
