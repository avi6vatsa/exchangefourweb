import type { Metadata } from "next";
import styles from "../audit.module.css";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Exchangefour | Audit request received",
  robots: { index: false, follow: false },
};

const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "/contact";

export default function ThankYouPage() {
  return (
    <>
      <section className={styles.stage}>
        <div className={styles.hero}>
          <div className={styles.check} aria-hidden="true">✓</div>
          <h1>Your audit request <em>is in.</em></h1>
          <p className={styles.lead}>We’ll email you a link when your report is ready. Read it online or download the PDF to share with your team.</p>
        </div>
        <article className={styles.call}>
          <div>
            <p className={styles.caption}>AI search strategy call · 20 minutes</p>
            <h2>Find out why AI picks your competitors.</h2>
            <a href={BOOKING_URL} className="action">Book my strategy call <span aria-hidden="true">↗</span></a>
          </div>
          <div>
            <h3>What we’ll cover</h3>
            <ol>
              <li>Which questions your customers ask before they buy.</li>
              <li>Where competitors get mentioned in AI answers.</li>
              <li>One change to your site we’d prioritize and how to track it.</li>
            </ol>
          </div>
        </article>
        <p className={styles.note}>Booking is optional. Your report will arrive either way.</p>
      </section>
      <Footer />
    </>
  );
}
