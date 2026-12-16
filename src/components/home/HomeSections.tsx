import Link from "next/link";
import Image from "next/image";
import { SERVICE_LINKS } from "@/lib/serviceLinks";
import { HOME_SHORTCUTS } from "@/lib/homeNavigation";

// Pinned sections stay under .contents so GSAP can move nodes into pin spacers
// without changing the React-owned parent when the homepage unmounts.
export default function HomeSections() {
  return (
    <>
      <header className="mast">
        <button className="brand" data-go="top">
          <Image
            className="ef-logo"
            src="/brand/exchange-four.svg"
            alt="Exchange Four"
            width={880}
            height={272}
            unoptimized
          />
        </button>
        <nav aria-label="Services and page sections">
          {HOME_SHORTCUTS.map(({ id, label }) =>
            id === "services" ? (
              <div key={id}>
                <button className="service-trigger" type="button" popoverTarget="service-dropdown">
                  {label}
                </button>
                <div id="service-dropdown" popover="auto" data-lenis-prevent="">
                  {SERVICE_LINKS.map((service) => (
                    <a key={service.href} href={service.href}>
                      {service.label}<span>{service.description}</span>
                    </a>
                  ))}
                  <div className="service-actions">
                    <a href="/services" className="service-overview">All services</a>
                    <button type="button" data-go={id} popoverTarget="service-dropdown" popoverTargetAction="hide">
                      Services demo ↓
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <button key={id} data-go={id}>{label}</button>
            ),
          )}
        </nav>
        <div>
          <a
            className="action primary"
            target="_blank"
            rel="noopener"
            href="/contact"
          >
            Request a call{" "}
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 19L19 5M7 5h12v12" />
            </svg>
          </a>
        </div>
      </header>
      <div className="contents">
        <section className="hero_section" id="top">
          <div className="hero_title">
            <div className="hero_title_heading"></div>
          </div>
          <div className="front">
            <div className="intro">
              <div className="center">
                <h1>
                  Your On-Demand
                  <br />
                  <em>Revenue Engine</em>
                </h1>
                <p>
                  Your team at Exchange Four runs your marketing and builds
                  custom AI workflows to bring in new customers and keep them
                  coming back.
                </p>
                <div className="buttons">
                  <button className="action quiet" data-go="services">
                    Learn More
                    <svg
                      width="21"
                      height="21"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.65"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </button>
                  <a className="primary action" href="/growth-plan">
                    Get Your 90-Day Growth Plan
                    <svg
                      width="21"
                      height="21"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.65"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
            <div className="start">
              <div className="pick">Start with a free audit</div>
              <div className="entries" id="offers">
                <Link className="entry app" href="/seo-audit" prefetch={false}>
                  <span className="entrytop">
                    <span>
                      <svg
                        className="motif"
                        aria-hidden="true"
                        width="53"
                        height="53"
                        viewBox="0 0 54 54"
                        fill="none"
                        stroke="#2e6195"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="25" cy="23" r="14" fill="#fff" />
                        <circle cx="25" cy="23" r="9" stroke="#97c0e1" />
                        <path d="M35 34l10 10" strokeWidth="5" />
                        <path
                          d="M25 16q0 7 7 7-7 0-7 7 0-7-7-7 7 0 7-7"
                          fill="#2e6195"
                        />
                      </svg>
                    </span>
                    <small>Free</small>
                  </span>
                  <strong>SEO &amp; AI Search Audit</strong>
                  <span className="q">
                    See where Google and AI recommend your competitors instead
                    of you.
                  </span>
                  <span className="link">
                    Start audit{" "}
                    <svg
                      width="21"
                      height="21"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.65"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                </Link>
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- The audit proxy returns standalone HTML, so it requires document navigation. */}
                <a className="entry app" href="/website-audit">
                  <span className="entrytop">
                    <span>
                      <svg
                        className="motif"
                        aria-hidden="true"
                        width="53"
                        height="53"
                        viewBox="0 0 54 54"
                        fill="none"
                        stroke="#2e6195"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect
                          x="7"
                          y="11"
                          width="40"
                          height="31"
                          rx="5"
                          fill="white"
                        />
                        <path d="M7 19h40M13 15h1m4 0h1m4 0h1" />
                        <rect
                          x="12"
                          y="24"
                          width="12"
                          height="12"
                          fill="#d7e7f4"
                          stroke="none"
                        />
                        <path d="M29 26h12m-12 5h7" />
                        <path fill="#2e6195" d="M31 34l16 6-7 2-2 7Z" />
                      </svg>
                    </span>
                    <small>Free</small>
                  </span>
                  <strong>Website Audit</strong>
                  <span className="q">
                    Find the three changes that could turn more visits into
                    enquiries and sales.
                  </span>
                  <span className="link">
                    Start audit{" "}
                    <svg
                      width="21"
                      height="21"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.65"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="section advantages_section">
          <div className="advrow">
            <div className="adv_box">
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 10l16-6v14L4 14zM8 15l2 6H6l-2-7" />
              </svg>
              Attract
            </div>
            <div className="adv_box">
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 4h18v13H9l-6 4zM7 9h10m-10 4h6" />
              </svg>
              Engage
            </div>
            <div className="adv_box">
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12l5 5L20 6" />
              </svg>
              Convert
            </div>
            <div className="adv_box">
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 2l2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3z" />
              </svg>
              Retain
            </div>
          </div>
        </section>
        <div className="intersection_triggger">
          <section className="section intersection_section">
            <div className="text-zoom-in-first">
              <h2>
                Find more customers like your best ones.
                <span className="explain">
                  Your sales records show who buys again. Surveys and interviews
                  reveal why they chose you and what they searched for before
                  they found you.
                </span>
              </h2>
            </div>
          </section>
          <section className="section text-zoom-in-second unified_lines_trigger">
            <h2>
              Turn the first reply into a sale.
              <span className="explain">
                Your marketing team turns those searches into ads, videos and
                useful guides. When someone responds, your AI agent can
                recommend a product, prepare a quote or take an order.
              </span>
            </h2>
          </section>
        </div>
        <div className="circle_mask_zoom_trigger">
          <section className="section zoom-left-trigger">
            <div className="response">
              <span className="tag">
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 2l2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3z" />
                </svg>
                Revenue tracking
              </span>
              <h2>Leads. Sales. Revenue.</h2>
              <p>
                Trace qualified leads, first orders and repeat purchases back to
                the campaigns that brought them in.
              </p>
            </div>
          </section>
        </div>
        <div className="circle_mask_light_zoom_trigger"></div>
        <section className="section services_section rotation_trigger">
          <div className="services_section_text">Services</div>
        </section>
        <section className="section brand_carousel_trigger">
          <div className="reel">
            <div className="mask_text_fade_in">
              <h2>The results.</h2>
            </div>
            <div className="mask_text_fade_out">
              <h2>
                What counts as
                <br />a win for you?
              </h2>
            </div>
            <div className="box_row_container">
              <div className="box_row_container_inner">
                <div className="line_box_container right">
                  <div className="line_box_circle"></div>
                  <svg
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 9l9-6 9 6v12H3zM9 21v-8h6v8" />
                  </svg>
                  <small>Local services</small>
                  <strong>Booked visits</strong>
                </div>
                <div className="line_box_container right">
                  <div className="line_box_circle"></div>
                  <svg
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 5h2l3 12h11l2-9H6m4 12h.01M18 20h.01" />
                  </svg>
                  <small>Ecommerce</small>
                  <strong>Paid orders</strong>
                </div>
                <div className="line_box_container right">
                  <div className="line_box_circle"></div>
                  <svg
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 7h16v13H4zM9 7V4h6v3M4 12h16m-8-1v3" />
                  </svg>
                  <small>B2B services</small>
                  <strong>Qualified leads</strong>
                </div>
                <div className="line_box_container text_box">
                  <div className="line_box_circle"></div>
                  <small>Jordan Samuel</small>
                  <strong>675%</strong>
                  <span>Return on ad spend</span>
                </div>
                <div className="line_box_container text_box">
                  <div className="line_box_circle"></div>
                  <small>Reliable Translations</small>
                  <strong>672</strong>
                  <span>Qualified B2B leads</span>
                </div>
                <div className="line_box_container text_box">
                  <div className="line_box_circle"></div>
                  <small>AOP Consultancy</small>
                  <strong>2,110</strong>
                  <span>Enquiries in three months</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export function HomeDetails() {
  return (
    <>
      <div id="more">
        <section id="services" tabIndex={-1} className="block">
          <h2>Attract. Engage. Convert.</h2>
          <p className="invitation">
            Choose a business and play the customer. See how your answers change
            what happens next.
          </p>
          <div className="play">
            <div className="markets" role="group" aria-label="Example business">
              <button data-market="0">Online store</button>
              <button data-market="1">Local services</button>
              <button data-market="2">B2B services</button>
              <button data-market="3">SaaS</button>
            </div>
            <div className="track" role="group" aria-label="Workflow stage">
              <button data-track="0">
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 10l16-6v14L4 14zM8 15l2 6H6l-2-7" />
                </svg>
                Attract
              </button>
              <button data-track="1">
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 4h18v13H9l-6 4zM7 9h10m-10 4h6" />
                </svg>
                Engage
              </button>
              <button data-track="2">
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12l5 5L20 6" />
                </svg>
                Convert
              </button>
            </div>
            <div className="theatre">
              <div className="briefing">
                <small id="job"></small>
                <h3 id="promise"></h3>
                <p id="method"></p>
                <div id="tools"></div>
                <div id="trace" aria-live="polite"></div>
              </div>
              <div className="preview">
                <div className="app specimen">
                  <div className="samplebar">
                    <Image
                      className="ef-logo"
                      src="/brand/exchange-four.svg"
                      alt="Exchange Four"
                      width={880}
                      height={272}
                      unoptimized
                    />
                    <small>Sample workflow</small>
                  </div>
                  <div id="artifact" aria-live="polite"></div>
                </div>
              </div>
            </div>
          </div>
          <details id="catalogue">
            <summary>Explore all services</summary>
            <div className="buckets">
              <article className="bucket">
                <div className="bucketlead">
                  <div className="bucketname">
                    <svg
                      width="21"
                      height="21"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.65"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 10l16-6v14L4 14zM8 15l2 6H6l-2-7" />
                    </svg>{" "}
                    Attract
                  </div>
                  <h3>Get found by the right buyers.</h3>
                  <p>
                    AI finds patterns in surveys, reviews and search data. Your
                    team turns them into a clear offer and campaigns aimed at
                    people who need it.
                  </p>
                </div>
                <div className="svc">
                  <details>
                    <summary>
                      <strong>Research &amp; strategy</strong>
                      <b>+</b>
                    </summary>
                    <div className="inside">
                      <p>
                        Learn who buys, why they choose you and how to reach
                        more people like them.
                      </p>
                      <ul>
                        <li>Market analysis</li>
                        <li>Product research</li>
                        <li>Competitor analysis</li>
                        <li>Customer interviews and surveys</li>
                        <li>Audience profiles</li>
                        <li>Brand positioning and messaging</li>
                        <li>Fractional marketing leadership</li>
                        <li>Go-to-market planning</li>
                        <li>Brand identity and guidelines</li>
                        <li>Personal branding</li>
                      </ul>
                    </div>
                  </details>
                  <details>
                    <summary>
                      <strong>Search &amp; reputation</strong>
                      <b>+</b>
                    </summary>
                    <div className="inside">
                      <p>
                        Improve search visibility, request honest reviews and
                        respond to feedback.
                      </p>
                      <button className="reviewlink" data-go="reviews">
                        Try the review example →
                      </button>
                      <ul>
                        <li>Website and SEO audits</li>
                        <li>Technical SEO</li>
                        <li>Local SEO and Google Business Profile</li>
                        <li>AI search visibility (AEO and GEO)</li>
                        <li>Keyword research</li>
                        <li>SEO content and publishing</li>
                        <li>Link building</li>
                        <li>Directory listings</li>
                        <li>Organic social discovery</li>
                        <li>PR campaigns</li>
                        <li>Reviews and reputation management</li>
                      </ul>
                    </div>
                  </details>
                  <details>
                    <summary>
                      <strong>Ads &amp; outreach</strong>
                      <b>+</b>
                    </summary>
                    <div className="inside">
                      <p>
                        Test audiences and messages across paid channels and
                        direct outreach. Track which campaigns bring qualified
                        leads.
                      </p>
                      <ul>
                        <li>Meta Ads</li>
                        <li>Google Ads</li>
                        <li>TikTok Ads</li>
                        <li>ChatGPT Ads</li>
                        <li>LinkedIn Ads</li>
                        <li>Cold email</li>
                        <li>LinkedIn outreach</li>
                        <li>Prospect research</li>
                        <li>Advertising audits and creative testing</li>
                        <li>Graphic design and static ads</li>
                      </ul>
                    </div>
                  </details>
                </div>
              </article>
              <article className="bucket">
                <div className="bucketlead">
                  <div className="bucketname">
                    <svg
                      width="21"
                      height="21"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.65"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 4h18v13H9l-6 4zM7 9h10m-10 4h6" />
                    </svg>{" "}
                    Engage
                  </div>
                  <h3>Turn interest into conversations.</h3>
                  <p>
                    Your creatives turn buyer questions into useful content. AI
                    agents answer calls and messages in your brand voice and
                    flag requests that need a person.
                  </p>
                </div>
                <div className="svc">
                  <details>
                    <summary>
                      <strong>Content &amp; video</strong>
                      <b>+</b>
                    </summary>
                    <div className="inside">
                      <p>
                        Turn one customer question into a video, a post and an
                        email that explain your answer.
                      </p>
                      <ul>
                        <li>Direct-response copywriting</li>
                        <li>Content creation</li>
                        <li>Video scripting</li>
                        <li>Video editing and sound design</li>
                        <li>AI creative production</li>
                        <li>Social media management</li>
                        <li>YouTube production</li>
                      </ul>
                    </div>
                  </details>
                  <details>
                    <summary>
                      <strong>Calls, chat &amp; DMs</strong>
                      <b>+</b>
                    </summary>
                    <div className="inside">
                      <p>
                        Give buyers a helpful reply on their preferred channel
                        and keep your team in the conversation.
                      </p>
                      <ul>
                        <li>WhatsApp, Instagram and Messenger DMs</li>
                        <li>SMS and web chat</li>
                        <li>AI phone receptionist</li>
                        <li>Business phone and call summaries</li>
                        <li>Missed-call text back</li>
                        <li>Human handoff</li>
                        <li>Team inbox</li>
                      </ul>
                    </div>
                  </details>
                  <details>
                    <summary>
                      <strong>Email &amp; follow-up</strong>
                      <b>+</b>
                    </summary>
                    <div className="inside">
                      <p>
                        Follow up based on what someone read, asked or bought.
                        Invite past customers back at the right time.
                      </p>
                      <ul>
                        <li>Email and SMS campaigns</li>
                        <li>Welcome and nurture sequences</li>
                        <li>Win-back campaigns</li>
                        <li>Customer communities</li>
                        <li>Retargeting</li>
                        <li>Forms, surveys and quizzes</li>
                      </ul>
                    </div>
                  </details>
                </div>
              </article>
              <article className="bucket">
                <div className="bucketlead">
                  <div className="bucketname">
                    <svg
                      width="21"
                      height="21"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.65"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12l5 5L20 6" />
                    </svg>{" "}
                    Convert
                  </div>
                  <h3>Win the sale and earn the next one.</h3>
                  <p>
                    AI recommends an offer and helps buyers book or pay. Your
                    team connects the sale to your CRM, automates onboarding and
                    tracks repeat revenue.
                  </p>
                </div>
                <div className="svc">
                  <details>
                    <summary>
                      <strong>Websites &amp; funnels</strong>
                      <b>+</b>
                    </summary>
                    <div className="inside">
                      <p>
                        Give buyers a clear path from a first visit to a signed
                        agreement, booking or paid order.
                      </p>
                      <ul>
                        <li>Offer design and pricing</li>
                        <li>Web design and development</li>
                        <li>Ecommerce stores</li>
                        <li>Landing pages</li>
                        <li>Sales and webinar funnels</li>
                        <li>Conversion testing</li>
                        <li>Domains and hosting</li>
                        <li>Online courses and memberships</li>
                        <li>Checkout and payment links</li>
                        <li>Abandoned cart recovery</li>
                      </ul>
                    </div>
                  </details>
                  <details>
                    <summary>
                      <strong>AI sales &amp; CRM</strong>
                      <b>+</b>
                    </summary>
                    <div className="inside">
                      <p>
                        Qualify the buyer, address objections and help them
                        complete the purchase. Give your team a record of every
                        step.
                      </p>
                      <ul>
                        <li>Conversational AI sales</li>
                        <li>Lead qualification</li>
                        <li>Product recommendations and objection handling</li>
                        <li>Booking and rescheduling</li>
                        <li>CRM setup and migration</li>
                        <li>Sales pipelines and lead routing</li>
                        <li>Calendars and reminders</li>
                        <li>Estimates, invoices and payments</li>
                        <li>Proposals and contracts</li>
                        <li>Sales team playbooks</li>
                      </ul>
                    </div>
                  </details>
                  <details>
                    <summary>
                      <strong>Automation &amp; revenue</strong>
                      <b>+</b>
                    </summary>
                    <div className="inside">
                      <p>
                        Connect the tools you use, start customer onboarding
                        after payment and see which campaigns lead to repeat
                        business.
                      </p>
                      <ul>
                        <li>Workflow automation</li>
                        <li>Client portals and mobile access</li>
                        <li>API integrations</li>
                        <li>Custom AI agents</li>
                        <li>Document processing</li>
                        <li>Client onboarding</li>
                        <li>Referral programmes</li>
                        <li>Analytics and attribution</li>
                        <li>Performance dashboards</li>
                        <li>Ongoing optimisation</li>
                        <li>Revenue forecasting</li>
                      </ul>
                    </div>
                  </details>
                </div>
              </article>
            </div>
            <button className="action quiet" id="expand" aria-expanded="false">
              Show all services +
            </button>
          </details>
        </section>
        <section id="journey" tabIndex={-1} className="block">
          <span className="tag">
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 4h6v6H4zM14 14h6v6h-6zM10 7h7v7M7 10v7h7" />
            </svg>
            How it works
          </span>
          <h2>
            How your marketing works
            <br />
            from research to repeat sales.
          </h2>
          <div className="walk">
            <div className="blueprint">
              <div className="nodes">
                <button className="node" data-stage="0">
                  <span>
                    <svg
                      width="21"
                      height="21"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.65"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 20V10m6 10V4m6 16v-6m5 6H2" />
                    </svg>
                  </span>
                  <b>
                    <span className="phasekey">RESEARCH</span>Your customers
                  </b>
                  <i>01</i>
                </button>
                <button className="node" data-stage="1">
                  <span>
                    <svg
                      width="21"
                      height="21"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.65"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 2l2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3z" />
                    </svg>
                  </span>
                  <b>
                    <span className="phasekey">STRATEGY</span>Your positioning
                  </b>
                  <i>02</i>
                </button>
                <button className="node" data-stage="2">
                  <span>
                    <svg
                      width="21"
                      height="21"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.65"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 10l16-6v14L4 14zM8 15l2 6H6l-2-7" />
                    </svg>
                  </span>
                  <b>
                    <span className="phasekey">ATTRACT</span>Reach &amp; engage
                  </b>
                  <i>03</i>
                </button>
                <button className="node" data-stage="3">
                  <span>
                    <svg
                      width="21"
                      height="21"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.65"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 4h18v13H9l-6 4zM7 9h10m-10 4h6" />
                    </svg>
                  </span>
                  <b>
                    <span className="phasekey">ENGAGE &amp; CONVERT</span>Sales
                    &amp; follow-up
                  </b>
                  <i>04</i>
                </button>
                <button className="node" data-stage="4">
                  <span>
                    <svg
                      width="21"
                      height="21"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.65"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12l5 5L20 6" />
                    </svg>
                  </span>
                  <b>
                    <span className="phasekey">RESULTS</span>Leads, sales &amp;
                    revenue
                  </b>
                  <i>05</i>
                </button>
              </div>
            </div>
            <div className="scene">
              <div aria-live="polite" id="scene"></div>
              <div className="steps">
                <button id="backstage">← Back</button>
                <button id="forward" className="primary action"></button>
              </div>
            </div>
          </div>
        </section>
        <section className="block" id="reviews">
          <div>
            <span className="tag">
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 4h18v13H9l-6 4zM7 9h10m-10 4h6" />
              </svg>
              Reputation management
            </span>
            <h2>Stop the same complaint from showing up twice.</h2>
            <p>
              AI spots complaints that keep coming up. Your team approves a
              personal reply, then changes the part of the customer experience
              that caused the problem.
            </p>
            <div className="choices">
              <button data-review="0">Slow replies</button>
              <button data-review="1">Unclear pricing</button>
              <button data-review="2">Delivery delays</button>
            </div>
          </div>
          <div className="reviewdesk">
            <div className="app">
              <div className="reviewtop">
                <small>Sample review</small>
                <span aria-label="3 out of 5 stars">
                  ★★★<span>★★</span>
                </span>
              </div>
              <div aria-live="polite" id="feedback"></div>
            </div>
          </div>
        </section>
        <section id="industries" tabIndex={-1} className="block">
          <span className="tag">
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 4h6v6H4zM14 14h6v6h-6zM10 7h7v7M7 10v7h7" />
            </svg>
            Interactive examples
          </span>
          <h2>What could AI take off your team’s plate?</h2>
          <div className="sample">
            <div className="desc">
              <div
                className="tabs"
                role="group"
                aria-label="Choose an industry"
              >
                <button
                  aria-label="Local services"
                  data-ind="0"
                  className="tab"
                >
                  <svg
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 9l9-6 9 6v12H3zM9 21v-8h6v8" />
                  </svg>
                  Local services
                </button>
                <button aria-label="Ecommerce" data-ind="1" className="tab">
                  <svg
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 5h2l3 12h11l2-9H6m4 12h.01M18 20h.01" />
                  </svg>
                  Ecommerce
                </button>
                <button aria-label="B2B services" data-ind="2" className="tab">
                  <svg
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 7h16v13H4zM9 7V4h6v3M4 12h16m-8-1v3" />
                  </svg>
                  B2B services
                </button>
                <button aria-label="SaaS" data-ind="3" className="tab">
                  <svg
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 4h6v6H4zM14 14h6v6h-6zM10 7h7v7M7 10v7h7" />
                  </svg>
                  SaaS
                </button>
                <span className="hub" aria-hidden="true">
                  <svg
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 2l2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3z" />
                  </svg>
                </span>
              </div>
              <small>Illustrative workflow</small>
              <h3 data-field="1"></h3>
              <p data-field="2"></p>
              <b>What to measure</b>
              <p data-field="9"></p>
            </div>
            <div className="deskstage">
              <div className="demo app">
                <div className="demohead">
                  <b>
                    <svg
                      width="21"
                      height="21"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.65"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 2l2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3z" />
                    </svg>{" "}
                    <span id="stepname"></span>
                  </b>
                  <small id="progress"></small>
                </div>
                <div id="sampleBody" aria-live="polite"></div>
                <div className="steps">
                  <button id="prev">← Back</button>
                  <button className="action primary" id="next">
                    Next step →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="software" tabIndex={-1} className="block">
          <span className="tag">
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 5h14v14H5zM5 10h14M10 10v9" />
            </svg>
            Software &amp; services
          </span>
          <h2>How much do you want to run in-house?</h2>
          <div className="mode">
            <article>
              <div className="mini">
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 5h14v14H5zM5 10h14M10 10v9" />
                </svg>
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 4h18v13H9l-6 4zM7 9h10m-10 4h6" />
                </svg>
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 6h18v15H3zM3 11h18M8 3v5m8-5v5m-8 7h3" />
                </svg>
              </div>
              <h3>Run it with Exchange Four software</h3>
              <p>
                Give your team one inbox for calls and messages, a shared
                calendar and a CRM that tracks each sale.
              </p>
              <button data-info="0">Explore the tools ↗</button>
            </article>
            <article>
              <div className="mini">
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 3h9l4 4v14H6zM14 3v6h5M9 12h7m-7 4h5" />
                </svg>{" "}
                →{" "}
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 4h6v6H4zM14 14h6v6h-6zM10 7h7v7M7 10v7h7" />
                </svg>{" "}
                →{" "}
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12l5 5L20 6" />
                </svg>
              </div>
              <h3>Build a custom workflow</h3>
              <p>
                Show us how you sell. We connect your tools, test the handoffs
                and teach your team to run the workflow.
              </p>
              <button data-info="1">Walk through a build ↗</button>
            </article>
            <article>
              <div className="mini">
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 10l16-6v14L4 14zM8 15l2 6H6l-2-7" />
                </svg>
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 20V10m6 10V4m6 16v-6m5 6H2" />
                </svg>
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 2l2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3z" />
                </svg>
              </div>
              <h3>Get a managed marketing team</h3>
              <p>
                We research your customers, create the ads and manage the AI
                follow-up. Paid jobs guide what we test next.
              </p>
              <button data-info="2">See managed services ↗</button>
            </article>
          </div>
        </section>
        <section className="block" id="estimate">
          <div className="savings">
            <span className="tag">
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 2l2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3z" />
              </svg>
              AI time savings calculator
            </span>
            <h2>How much of your week could you get back?</h2>
            <p>
              Start with an example or enter the hours your whole team spends on
              each task every week.
            </p>
            <div className="presets">
              <button data-hours="40">40 hrs/week</button>
              <button data-hours="80">80 hrs/week</button>
              <button data-hours="100">100 hrs/week</button>
            </div>
            <div className="timepanel">
              <div className="dialrow">
                <div>
                  <small>Estimated weekly savings</small>
                  <output id="hours" aria-live="polite"></output>
                  <span id="days"></span>
                </div>
                <svg className="dial" viewBox="0 0 120 120" aria-hidden="true">
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="#5095cd"
                    strokeWidth="4"
                    pathLength="120"
                    strokeDasharray="1 1"
                  />
                  <circle
                    fill="none"
                    cx="60"
                    cy="60"
                    r="45"
                    stroke="#2e6195"
                    strokeWidth="10"
                  />
                  <circle
                    id="arc"
                    cx="60"
                    cy="60"
                    r="45"
                    fill="none"
                    stroke="#96bfe1"
                    strokeWidth="10"
                    pathLength="100"
                    strokeDasharray="50 100"
                    transform="rotate(-90 60 60)"
                  />
                  <text
                    x="60"
                    y="66"
                    textAnchor="middle"
                    fill="white"
                    id="dialtext"
                  ></text>
                </svg>
              </div>
              <div className="timebar">
                <div></div>
              </div>
              <div className="counts">
                <span id="left"></span>
                <span id="total"></span>
              </div>
              <label htmlFor="rate">
                Assumed time saved with AI <b id="pct"></b>
              </label>
              <input
                id="rate"
                type="range"
                min="0"
                max="60"
                step="5"
                defaultValue="50"
              />
              <div className="counts">
                <span>0%</span>
                <span>60%</span>
              </div>
            </div>
            <p className="fine">
              For example, cutting 80 team hours by 50% saves 40 hours. Cutting
              100 by 60% saves 60. These are scenarios. Allow time for human
              review.
            </p>
          </div>
          <div className="tasklist app">
            <div className="task">
              <strong>Marketing task</strong>
              <strong>Hours / wk</strong>
              <strong>Saved</strong>
            </div>
            <div className="task">
              <label htmlFor="task0">Customer &amp; market research</label>
              <input
                type="number"
                id="task0"
                min="0"
                step="0.1"
                defaultValue="10"
                data-base="10"
              />
              <span></span>
            </div>
            <div className="task">
              <label htmlFor="task1">SEO &amp; content writing</label>
              <input
                type="number"
                id="task1"
                min="0"
                step="0.1"
                defaultValue="18"
                data-base="18"
              />
              <span></span>
            </div>
            <div className="task">
              <label htmlFor="task2">Video editing &amp; creative</label>
              <input
                type="number"
                id="task2"
                min="0"
                step="0.1"
                defaultValue="16"
                data-base="16"
              />
              <span></span>
            </div>
            <div className="task">
              <label htmlFor="task3">Ad testing &amp; management</label>
              <input
                type="number"
                id="task3"
                min="0"
                step="0.1"
                defaultValue="12"
                data-base="12"
              />
              <span></span>
            </div>
            <div className="task">
              <label htmlFor="task4">Social media scheduling</label>
              <input
                type="number"
                id="task4"
                min="0"
                step="0.1"
                defaultValue="8"
                data-base="8"
              />
              <span></span>
            </div>
            <div className="task">
              <label htmlFor="task5">Email &amp; SMS campaigns</label>
              <input
                type="number"
                id="task5"
                min="0"
                step="0.1"
                defaultValue="10"
                data-base="10"
              />
              <span></span>
            </div>
            <div className="task">
              <label htmlFor="task6">Lead follow-up &amp; CRM</label>
              <input
                type="number"
                id="task6"
                min="0"
                step="0.1"
                defaultValue="18"
                data-base="18"
              />
              <span></span>
            </div>
            <div className="task">
              <label htmlFor="task7">Reporting &amp; analysis</label>
              <input
                type="number"
                id="task7"
                min="0"
                step="0.1"
                defaultValue="8"
                data-base="8"
              />
              <span></span>
            </div>
            <div className="counts">
              <button id="reset">Reset example ↻</button>
              <button id="clear">Clear hours</button>
            </div>
          </div>
        </section>
        <section className="block" id="results" tabIndex={-1}>
          <span className="tag">
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 20V10m6 10V4m6 16v-6m5 6H2" />
            </svg>
            Client case studies
          </span>
          <h2>Where the work paid off.</h2>
          <div className="filters">
            <button data-filter="0">All work</button>
            <button data-filter="1">Attract</button>
            <button data-filter="2">Engage</button>
            <button data-filter="3">Convert</button>
          </div>
          <div className="proof">
            <a
              data-win="1"
              target="_blank"
              rel="noopener"
              href="/case-studies/paytm"
            >
              <b>
                PayTM
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 19L19 5M7 5h12v12" />
                </svg>
              </b>
              <small>Influencer marketing</small>
              <strong>50M+</strong>
              <p>video views in 72 hours</p>
              <span>Exchange Four ↗</span>
            </a>
            <a
              data-win="1"
              target="_blank"
              rel="noopener"
              href="https://growthdrivendigital.com/seo-services-ability-school/"
            >
              <b>
                Ability School
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 19L19 5M7 5h12v12" />
                </svg>
              </b>
              <small>Search optimization</small>
              <strong>+921%</strong>
              <p>new website users</p>
              <span>Growth Driven Digital ↗</span>
            </a>
            <a
              data-win="1"
              target="_blank"
              rel="noopener"
              href="/case-studies/joanna-vargas"
            >
              <b>
                Joanna Vargas
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 19L19 5M7 5h12v12" />
                </svg>
              </b>
              <small>SEO &amp; Google Ads</small>
              <strong>+133%</strong>
              <p>organic leads</p>
              <span>Exchange Four ↗</span>
            </a>
            <a
              data-win="2"
              target="_blank"
              rel="noopener"
              href="https://growthdrivendigital.com/google-ads-services-command-your-brand/"
            >
              <b>
                Command Your Brand
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 19L19 5M7 5h12v12" />
                </svg>
              </b>
              <small>Google Ads</small>
              <strong>10–12</strong>
              <p>qualified leads per week, up from 1–2</p>
              <span>Growth Driven Digital ↗</span>
            </a>
            <a
              data-win="2"
              target="_blank"
              rel="noopener"
              href="/case-studies/life-with-paint"
            >
              <b>
                Life with Paint
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 19L19 5M7 5h12v12" />
                </svg>
              </b>
              <small>Shopify &amp; SEO</small>
              <strong>54,699</strong>
              <p>students booked on the platform</p>
              <span>Exchange Four ↗</span>
            </a>
            <a
              data-win="2"
              target="_blank"
              rel="noopener"
              href="https://growthdrivendigital.com/google-ads-services-judy-bechar/"
            >
              <b>
                Judy Bechar
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 19L19 5M7 5h12v12" />
                </svg>
              </b>
              <small>Course enrollment</small>
              <strong>55%</strong>
              <p>landing page conversion rate</p>
              <span>Growth Driven Digital ↗</span>
            </a>
            <a
              data-win="3"
              target="_blank"
              rel="noopener"
              href="/case-studies/churchbanners"
            >
              <b>
                ChurchBanners.com
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 19L19 5M7 5h12v12" />
                </svg>
              </b>
              <small>Google Ads</small>
              <strong>$220K</strong>
              <p>revenue in three months</p>
              <span>Exchange Four ↗</span>
            </a>
            <a
              data-win="3"
              target="_blank"
              rel="noopener"
              href="https://growthdrivendigital.com/google-ads-services-loox-presets/"
            >
              <b>
                Loox Presets
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 19L19 5M7 5h12v12" />
                </svg>
              </b>
              <small>Google Ads</small>
              <strong>394%</strong>
              <p>return on ad spend</p>
              <span>Growth Driven Digital ↗</span>
            </a>
            <a
              data-win="3"
              target="_blank"
              rel="noopener"
              href="/case-studies/aquanutech"
            >
              <b>
                Aquanutech
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 19L19 5M7 5h12v12" />
                </svg>
              </b>
              <small>Ecommerce marketing</small>
              <strong>+400%</strong>
              <p>revenue growth in three months</p>
              <span>Exchange Four ↗</span>
            </a>
          </div>
        </section>
        <section className="home-closing">
          <h2>Where are you losing customers?</h2>
          <p>
            Bring one part of your sales process that slows you down. On the
            call, you’ll map it out with an Exchange Four specialist.
          </p>
          <div className="callmap">
            <span>
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 20V10m6 10V4m6 16v-6m5 6H2" />
              </svg>
            </span>
            <div>
              <b>On your call</b>
              <ul>
                <li>Trace the path from enquiry to sale</li>
                <li>Find where buyers drop out</li>
                <li>Choose the first fix to test</li>
              </ul>
            </div>
            <span>
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 4h6v6H4zM14 14h6v6h-6zM10 7h7v7M7 10v7h7" />
              </svg>
            </span>
          </div>
          <a
            className="action primary"
            target="_blank"
            rel="noopener"
            href="/contact"
          >
            Request a call{" "}
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 19L19 5M7 5h12v12" />
            </svg>
          </a>
          <div className="next-contact">
            Share your details and the team will follow up.
          </div>
          <div className="foot">
            <button className="brand" data-go="top">
              <Image
                className="ef-logo"
                src="/brand/exchange-four.svg"
                alt="Exchange Four"
                width={880}
                height={272}
                unoptimized
              />
            </button>
            <a href="mailto:avi@exchangefour.com">avi@exchangefour.com</a>
            <Link prefetch={false} href="/about">About us</Link>
            <Link prefetch={false} href="/services">Services</Link>
            <Link prefetch={false} href="/case-studies">Case studies</Link>
            <Link prefetch={false} href="/blog">Insights</Link>
            <button data-go="top">Back to top ↑</button>
          </div>
        </section>
      </div>
      <dialog data-lenis-prevent="" aria-labelledby="modal-title">
        <form method="dialog">
          <button aria-label="Close">
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 5l14 14M19 5 5 19" />
            </svg>
          </button>
        </form>
        <div id="detail"></div>
      </dialog>
    </>
  );
}
