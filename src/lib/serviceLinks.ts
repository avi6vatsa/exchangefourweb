// Keep the standalone service documents and the React site in the same order.
export const SERVICE_LINKS = [
  {
    href: "/ai-marketing",
    label: "AI Marketing",
    description: "Attract customers and run campaigns.",
  },
  {
    href: "/ai-automation",
    label: "AI Automation",
    description: "Connect your tools and automate routine work.",
  },
  {
    href: "/conversational-ai",
    label: "Conversational AI",
    description: "Turn messages into sales and bookings.",
  },
] as const;

// Only the fixed entries above are interpolated. No request data enters the HTML.
export function serviceLinksHtml(path: string) {
  return SERVICE_LINKS.map(({ href, label, description }) => {
    const current = path === href ? ' aria-current="page"' : "";
    return `<a href="${href}"${current}>${label}<span>${description}</span></a>`;
  }).join("");
}
