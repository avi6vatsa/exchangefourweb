import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Exchangefour | Your report is on its way",
  robots: { index: false, follow: false },
};

const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "/contact";

export default function ThankYouPage() {
  return (
    <>
      <section className="px-6 pb-16 pt-20 md:px-10 md:pb-20 md:pt-28">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <h1>Got it. Your report is next.</h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-lg text-text-muted">
              We&rsquo;ll email it to you when it&rsquo;s ready. Check your spam folder if it doesn&rsquo;t show up.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line/20 px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-2">
          <Reveal>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-text-muted">What we&rsquo;re checking</p>
            <ul className="max-w-sm space-y-3 text-text-muted">
              <li>Where you rank on Google for the searches your customers run.</li>
              <li>Where you show up on the map, if your customers are local.</li>
              <li>Whether ChatGPT, Perplexity, Gemini and Claude recommend you. Or someone else.</li>
              <li>What on your site is holding you back.</li>
            </ul>
            <p className="mt-6 max-w-sm text-text-muted">
              Every number comes from a live search. If something doesn&rsquo;t check out, a person looks at it before
              it goes out.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-text-muted">While you wait</p>
            <h2 className="max-w-md">Want to be the one ChatGPT recommends?</h2>
            <p className="mt-6 max-w-sm text-text-muted">
              That&rsquo;s what the call is for. 20 minutes. We go through what we found, where customers are going to
              someone else, and what we&rsquo;d fix first. If it makes sense to work together, we&rsquo;ll tell you what
              that looks like. If not, you keep the plan.
            </p>
            <a
              href={BOOKING_URL}
              className="mt-8 inline-block bg-bg-dark px-10 py-4 text-sm font-medium tracking-wide text-text-on-dark transition-colors duration-300 hover:bg-button-hover"
            >
              Book your 20-minute call
            </a>
          </Reveal>
        </div>
      </section>

      <Footer />
    </>
  );
}
