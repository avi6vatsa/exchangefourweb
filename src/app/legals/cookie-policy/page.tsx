import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  alternates: { canonical: "/legals/cookie-policy" },
  title: "Cookie Policy | Exchange Four Agency",
  description:
    "How www.exchangefour.com uses cookies, which ones Google Analytics sets, and how to refuse them.",
};

export default function CookiePage() {
  return (
    <LegalPage title="Cookie Policy" lastUpdated="20 August 2026">
      <p>
        A cookie is a small file a website asks your browser to store, usually so
        it can recognise you on a later visit or track what you do across sites.
      </p>

      <h2>The cookies this site sets</h2>
      <p>
        We use Google Analytics to understand how the site is used — which pages
        are read, how visitors arrive, and where they leave. It is the only tool
        on the site that sets a cookie. We do not run advertising or retargeting
        pixels, we have advertising signals switched off, and we do not sell what
        it collects.
      </p>
      <p>Google Analytics sets these cookies:</p>
      <ul>
        <li>
          <strong>_ga</strong> — distinguishes one visitor from another. Expires
          after two years.
        </li>
        <li>
          <strong>_ga_&lt;id&gt;</strong> — keeps track of the current visit.
          Expires after two years.
        </li>
      </ul>
      <p>
        What is measured is how the site is used, not who you are. We do not send
        your name, email address or anything you type into a form to Google
        Analytics.
      </p>

      <h2>Refusing or removing them</h2>
      <p>
        You can block or delete cookies in your browser settings at any time, and
        the site works normally without them. Google also publishes a{" "}
        <a
          href="https://tools.google.com/dlpage/gaoptout"
          rel="noopener noreferrer"
          target="_blank"
        >
          browser add-on
        </a>{" "}
        that opts you out of Google Analytics across every site that uses it.
      </p>

      <h2>What is not a cookie</h2>
      <p>
        Our hosting provider records standard technical information each time a
        page is served, such as IP address, browser type and the page requested.
        That comes from the request itself rather than from a cookie, and it is
        described in our{" "}
        <a href="/legals/privacy-policy">Privacy Policy</a>.
      </p>
      <p>
        We load a small number of font and asset files needed to display the
        site. These are fetched to render the page and are not used to identify
        or track you.
      </p>

      <h2>Links to other sites</h2>
      <p>
        If you follow a link away from this site, the site you arrive at may set
        its own cookies. We do not control those and their own policies apply.
      </p>

      <h2>If this changes</h2>
      <p>
        Should we add any further cookie-setting tool, we will update this page
        before doing so.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy can go to{" "}
        <a href="mailto:avi@exchangefour.com">avi@exchangefour.com</a>.
      </p>
    </LegalPage>
  );
}
