import type { Metadata } from "next";
import { Barlow_Condensed, Lato } from "next/font/google";
import "./globals.css";
import PageRegion from "@/components/PageRegion";
import Navbar from "@/components/Navbar";
import TopBar from "@/components/TopBar";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import { ALLOW_INDEXING, GA_MEASUREMENT_ID, SITE_URL } from "@/lib/site";
import SmoothScroll from "@/components/SmoothScroll";
import RouteScrollReset from "@/components/RouteScrollReset";
import PageBorder from "@/components/PageBorder";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

/* Every declared weight becomes its own <link rel="preload" as="font">, which
   competes for bandwidth ahead of scripts and images. 300 was never rendered:
   swept across all 38 pages, no element computes to Lato 300, and it never
   appeared in document.fonts as loaded — CSS weight matching sends a request
   for 500 down to 400, never to 300. The remaining weights all render
   (Barlow 600 included: it is `.article-body th`, live on 16 of 29 articles). */
/* Lato ships 100/300/400/700/900 — there is no 500. `font-medium` sits on the
   buttons, the uppercase eyebrow labels, the menu links and the large About
   statements (126 rendered elements), and on all of them it is inert: CSS
   weight matching resolves 500 down to 400. Declaring 500 here is a build
   error, not a fix. Making those heavier means moving them to 700, which is a
   design decision, so the markup is left alone and this is written down
   instead. */
const lato = Lato({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Layout-level default, so the homepage is covered; each inner page overrides
  // it with its own path. Resolved against metadataBase, this makes every host
  // that serves the app — Railway preview included — canonicalise to the www
  // origin rather than competing with it for the same content.
  alternates: { canonical: "/" },
  title: "Exchange Four Agency | Home",
  description: "Your on-demand revenue engine. Proven strategy, AI intelligence, and accountable execution.",
  icons: {
    icon: "/favicon.png",
  },
  /* Defaults so every page produces a share card. Without these the site had
     no Open Graph tags at all outside /blog and /case-studies — pasting
     exchangefour.com into LinkedIn, WhatsApp or Slack rendered a bare link with
     no title or description. Inner pages override title and description with
     their own; this fills in the rest.

     Still missing an image: `openGraph.images` needs a real 1200×630 asset,
     which is a design job, not a code one. Until it exists, cards show text
     only — better than nothing at all, but not finished. */
  openGraph: {
    type: "website",
    siteName: "Exchange Four Agency",
    url: SITE_URL,
    title: "Exchange Four Agency",
    description:
      "Your on-demand revenue engine. Proven strategy, AI intelligence, and accountable execution.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Exchange Four Agency",
    description:
      "Your on-demand revenue engine. Proven strategy, AI intelligence, and accountable execution.",
  },
  // Opt-in indexing. Preview deployments stay noindex so they can never compete
  // with (or be mistaken for) the live domain; the production deployment sets
  // ALLOW_INDEXING=true. See src/lib/site.ts for why the default is the safe one.
  robots: ALLOW_INDEXING
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${lato.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-bg text-text">
        {/* Scroll-reveal sections start hidden and are shown by an observer.
            Without this, a visitor whose scripts fail — or a crawler that does
            not execute them — sees the page with most of its content invisible. */}
        <noscript>
          <style>{`.reveal{opacity:1;transform:none}`}</style>
        </noscript>
        <SmoothScroll />
        <RouteScrollReset />
        <Navbar />
        <TopBar />
        <PageRegion>{children}</PageRegion>
        <PageBorder />
      </body>
      {GA_MEASUREMENT_ID && (
        <>
          {/* Consent defaults. Must execute before gtag is configured, which is
              why this is `beforeInteractive` — those run before any Next module,
              in document order, ahead of GoogleAnalytics below.

              `analytics_storage` is granted so GA4 actually reports. Denying it
              produced a compliant but completely blind property: hits were
              accepted with a 204 yet no users, sessions or realtime data ever
              appeared, because GA4's behavioural modelling needs a consented
              baseline to model from and there was none.

              The ad_* signals stay denied. Nothing here uses Google Ads, so
              granting them would widen what is shared for no benefit.

              No banner is shown yet, so cookies are set on arrival — a
              deliberate, accepted trade. To move to opt-in later, flip
              analytics_storage back to 'denied', re-add wait_for_update, and
              have the banner call gtag('consent','update',...) on accept. */}
          <Script
            id="ga-consent-default"
            strategy="beforeInteractive"
            dangerouslySetInnerHTML={{
              __html: `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{
  ad_storage:'denied',
  ad_user_data:'denied',
  ad_personalization:'denied',
  analytics_storage:'granted'
});
`,
            }}
          />
          {/* Next's own component rather than the raw gtag snippet: this app
              navigates client-side, and the bare snippet only reports a pageview
              on a full document load. This one also fires on route changes.
              Rendered only when the ID is set, so local and preview traffic
              stays out of the property. */}
          <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />
        </>
      )}
    </html>
  );
}
