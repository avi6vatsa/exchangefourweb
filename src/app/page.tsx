import Footer from "@/components/Footer";
import CircleOverlay from "@/components/circle/CircleOverlay";
import HomeSections from "@/components/home/HomeSections";
import HomeAnimation from "@/components/home/HomeAnimation";
import { SITE_URL } from "@/lib/site";

/* Organization identity, on the homepage only — Google's guidance is to declare
   this once on the site's main page rather than repeat it on all 33 routes,
   where it would add bytes and say nothing new.

   `sameAs` is deliberately absent: it takes links to social profiles, and this
   site has none anywhere. That field is the one that does the real work, since
   it is how a search engine connects the string "Exchange Four Agency" to an
   actual entity it already knows about. Without it this block mostly restates
   the name, URL and logo. Tracked in issues.md — add the profile URLs and this
   becomes worth considerably more than it is today.

   URLs must be absolute here, unlike everywhere else in the app, because this
   is consumed off-page. */
const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Exchange Four Agency",
  url: SITE_URL,
  email: "avi@exchangefour.com",
  description:
    "Your on-demand revenue engine. Proven strategy, AI intelligence, and accountable execution.",
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/eflogo.png`,
    width: 784,
    height: 274,
  },
};

export default function Home() {
  return (
    <>
      {/* One wrapper around every pinned section, and it matters.
          ScrollTrigger's `pin: true` moves each pinned element into a
          generated `.pin-spacer`, so the DOM parent React recorded is no
          longer the real one. React detaches a deleted subtree's top-level
          host nodes *before* running effect cleanups, so ctx.revert() could
          never unwrap them in time — navigating away from the homepage threw
          "NotFoundError: Failed to execute 'removeChild'" and unmounted the
          whole app, which is why every page appeared blank until a manual
          reload. With the sections nested one level deeper, React only ever
          removes this div — whose parent really is <main> — and the
          pin-spacers go with it as descendants.
          Verified: /about -> /services never crashed, because those pages
          have no pins. */}
      <div className="contents">
        <HomeSections />
      </div>
      <Footer />
      {/* fixed overlay, rendered last like the reference does */}
      <CircleOverlay />
      <HomeAnimation />
      <script
        type="application/ld+json"
        // Local const, never user input; `<` escaped anyway so no future copy
        // change can close the tag early.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ORGANIZATION_SCHEMA).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
