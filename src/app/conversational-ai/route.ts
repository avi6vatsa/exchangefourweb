import { readFileSync } from "node:fs";
import { join } from "node:path";
import { serviceLinksHtml } from "@/lib/serviceLinks";
import { ALLOW_INDEXING, GA_MEASUREMENT_ID, SITE_URL } from "@/lib/site";

// Serve a standalone document so the global smooth-scroll and page transition
// components never compete with the native scroll position used by the wheel.
export const dynamic = "force-dynamic";

const html = readFileSync(join(process.cwd(), "src/app/conversational-ai/page.html"), "utf8");
const canonical = new URL("/conversational-ai", SITE_URL).href;

// Match the opt-in property and consent defaults in the main layout.
function analytics(id: string | undefined) {
  if (!id || !/^G-[A-Z0-9]+$/i.test(id)) return "";
  return `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>
<script>
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
gtag('js',new Date());
gtag('config','${id}');
</script>`;
}

export function GET() {
  const page = html
    .replaceAll("@@serviceLinks@@", serviceLinksHtml("/conversational-ai"))
    .replaceAll("@@canonical@@", canonical)
    .replace("@@analytics@@", analytics(GA_MEASUREMENT_ID));
  return new Response(page, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
      "X-Robots-Tag": ALLOW_INDEXING ? "index, follow" : "noindex, nofollow",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
    },
  });
}
