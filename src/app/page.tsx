import Footer from "@/components/Footer";
import CircleOverlay from "@/components/circle/CircleOverlay";
import HomeSections, { HomeDetails } from "@/components/home/HomeSections";
import HomeAnimation from "@/components/home/HomeAnimation";
import HomeInteractions from "@/components/home/HomeInteractions";
import "@/components/home/home.css";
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
    "Exchange Four runs your marketing and builds custom AI workflows to bring in new customers and keep them coming back.",
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/eflogo.png`,
    width: 784,
    height: 274,
  },
};

export const metadata = {
  title: "Your On-Demand Revenue Engine | Exchange Four",
  description: ORGANIZATION_SCHEMA.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div id="exchange-home" className="v0">
      <HomeSections />
      <CircleOverlay />
      <HomeDetails />
      <Footer />
      <HomeAnimation />
      <HomeInteractions />
      <script
        type="application/ld+json"
        // Local const, never user input; `<` escaped anyway so no future copy
        // change can close the tag early.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ORGANIZATION_SCHEMA).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
