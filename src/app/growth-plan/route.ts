import { ALLOW_INDEXING } from "@/lib/site";
import { render } from "./render.mjs";
export const dynamic = "force-dynamic";
export function GET(request: Request) {
  const index =
    ALLOW_INDEXING && new URL(request.url).pathname === "/growth-plan";
  const bookingUrl = new URL(request.url).pathname === "/growth-plan/thank-you"
    ? process.env.GROWTH_PLAN_BOOKING_URL
    : undefined;
  return new Response(render(bookingUrl, new URL(request.url).pathname === "/growth-plan/thank-you"), {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store",
      "Referrer-Policy": "no-referrer",
      "X-Robots-Tag": index ? "index, follow" : "noindex, nofollow",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy":
        "default-src 'none'; img-src data:; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
    },
  });
}
