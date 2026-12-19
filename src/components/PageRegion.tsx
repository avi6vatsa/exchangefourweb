"use client";

import { useSelectedLayoutSegments } from "next/navigation";

// Article routes provide a main landmark for the exact reviewed document.
// Keep navigation, dates and the global footer outside that landmark.
export default function PageRegion({ children }: { children: React.ReactNode }) {
  const parts = useSelectedLayoutSegments();
  const Region = parts[0] === "blog" && parts.length === 2 ? "div" : "main";
  return <Region className="main-wrapper relative flex-1">{children}</Region>;
}
