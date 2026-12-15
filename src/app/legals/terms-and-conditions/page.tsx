import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  alternates: { canonical: "/legals/terms-and-conditions" },
  title: "Terms & Conditions | Exchange Four Agency",
  description:
    "The terms governing your use of the Exchange Four Agency website, covering acceptable use, intellectual property, third-party links and liability.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" lastUpdated="20 August 2026">
      <p>
        These terms apply to your use of the Exchange Four Agency website at
        www.exchangefour.com. By using the site you accept them. If you do not
        accept them, please do not use the site.
      </p>
      <p>
        These terms cover the website only. Client work is governed by the
        separate written agreement signed for that engagement, and where the two
        differ, that agreement takes precedence.
      </p>

      <h2>Using this site</h2>
      <p>
        You may view, download and print pages from the site for your own
        reference and to evaluate working with us. You may not republish or
        redistribute our material as your own, present it as originating from
        anyone else, or use it to build a competing offering.
      </p>
      <p>
        Please do not attempt to gain unauthorised access to the site or the
        systems behind it, interfere with its operation, or use automated tools
        in a way that places an unreasonable load on it.
      </p>

      <h2>Our content</h2>
      <p>
        Unless stated otherwise, the text, design, graphics and code on this site
        belong to Exchange Four Agency or are used with permission. Nothing here
        transfers ownership of any of it to you.
      </p>
      <p>
        Third-party names and logos shown on the site remain the property of
        their respective owners and appear for identification only.
      </p>

      <h2>Enquiries you send us</h2>
      <p>
        When you submit an enquiry form you confirm the details you give are
        accurate and that you are entitled to share them. Sending an enquiry
        does not create a contract between us, and we are not obliged to respond
        to or take on any particular enquiry.
      </p>
      <p>
        How we handle the information you send is set out in our{" "}
        <a href="/legals/privacy-policy">Privacy Policy</a>.
      </p>

      <h2>Information on this site</h2>
      <p>
        Our articles and service descriptions are general commentary on strategy
        and marketing. They are not financial, legal, tax or professional advice,
        and they take no account of your particular circumstances. Any figures or
        outcomes we describe are illustrative and are not a promise of results.
        Please take your own professional advice before acting on anything you
        read here.
      </p>
      <p>
        We aim to keep the site accurate and current but do not guarantee that it
        is complete, error-free, or continuously available. We may change or
        withdraw any part of it without notice.
      </p>

      <h2>Links to other sites</h2>
      <p>
        Where we link to a site we do not operate, we do so because we think it
        may be useful. We do not control those sites and are not responsible for
        their content or their handling of your data. Their own terms apply once
        you leave ours.
      </p>

      <h2>Liability</h2>
      <p>
        We do not exclude or limit our liability where it would be unlawful to do
        so. Subject to that, we are not liable for indirect or consequential
        loss, or for lost profit, revenue, business or data, arising from your use
        of this site.
      </p>

      <h2>Changes to these terms</h2>
      <p>
        We may update these terms from time to time. The version published here
        is the one that applies, and the date above shows when it last changed.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms can go to{" "}
        <a href="mailto:avi@exchangefour.com">avi@exchangefour.com</a>.
      </p>
    </LegalPage>
  );
}
