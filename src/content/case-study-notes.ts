/**
 * Written additions to the case studies.
 *
 * Kept apart from `case-studies.ts` on purpose: that file is generated from the
 * source decks and gets overwritten, this one is edited by hand.
 *
 * Every sentence here is traceable to something — the client's own website (or
 * its archived copy, where the site is gone), the source decks, or published
 * research cited on the page. Nothing describes what happened inside an
 * engagement, because the decks do not record it and inventing it would put
 * fiction next to a named client and a revenue figure.
 *
 * The `about` and `reading` text is deliberately different on every page. That
 * is the point: the risk these pages carry is not length, it is 23 near-copies
 * of one template. Google's own position is that word count is no indicator of
 * thin content — added value is.
 */

export type Link = { label: string; url: string };

export type ClientNote = {
  /** What the business is, in its own words. Omitted where no source exists. */
  about?: string;
  /** Where `about` came from, shown to the reader. */
  aboutSource?: { label: string; archivedYear?: string };
  /** How to read the headline figure. */
  reading?: { text: string; links: Link[] };
  /** Our own articles worth reading alongside this study. */
  relatedReading?: { slug: string; title: string }[];
};

/**
 * What each service involves as a discipline — written once per discipline
 * rather than per client. Shared text adds no uniqueness, so it stays short and
 * carries the reader who does not know what the service is; the per-client
 * sections do the real work.
 */
export const DISCIPLINE_NOTES: Record<string, { title: string; text: string }> = {
  "website-design": {
    title: "What a build like this involves",
    text: "A launch build solves three problems at once: saying what the business does clearly enough that a stranger understands it in seconds, giving search engines a structure they can read, and keeping the path to an enquiry short. The visible design is the easy half — how pages are named and what each one is for decides whether the site still works a year later.",
  },
  seo: {
    title: "What this kind of SEO work involves",
    text: "Organic growth comes from three things done consistently: removing what stops search engines reading the site, publishing pages that answer what buyers actually search for, and earning enough credibility signals to rank. None of it is fast, and the work compounds — which is why results here are reported over months.",
  },
  "google-ads": {
    title: "What paid search work involves",
    text: "Paid search is bought attention, so structure decides whether it pays. Campaigns are built around buyer intent rather than product names, budget concentrates on the searches that convert, and the terms that waste money are excluded deliberately. Conversion tracking has to be right before any of it can be judged — an account without it is guessing.",
  },
  shopify: {
    title: "What a store build like this involves",
    text: "An ecommerce build is judged on one number: the share of visitors who buy. That comes from unglamorous things — how products are grouped, how few steps sit between interest and checkout, how the store behaves on a phone. Design carries the brand; conversion is usually won at checkout and lost to page speed.",
  },
  funnels: {
    title: "What funnel and automation work involves",
    text: "A funnel gives each step one job: capture interest cheaply, then raise order value once someone has already bought. Email automation keeps it running without anyone remembering to send anything — a welcome sequence, follow-up for the people who did not convert, reminders for abandoned carts.",
  },
  "full-service": {
    title: "What a full-service engagement involves",
    text: "When several things are broken at once, order matters more than effort. Diagnosis comes first — pricing errors, broken tracking, misconfigured product feeds — because optimising on top of bad data produces confident wrong answers. Only then is it worth rebuilding campaigns, and only after that is it worth spending more.",
  },
  influencer: {
    title: "What a campaign like this involves",
    text: "Organic reach at scale is a distribution problem, not a production one. A network of accounts seeds the same asset across platforms at once, then attention moves toward whichever cut is performing while the window is still open. Speed is the constraint — social attention on a single piece of content is measured in days.",
  },
  youtube: {
    title: "What YouTube work involves",
    text: "A channel grows on two things: the recommendation system deciding a video is worth suggesting, and search finding it. Titles, descriptions and thumbnails are ranking factors rather than decoration, and the platform optimises for whether viewers stay — so watch time and retention matter more than raw views.",
  },
};

/** Maps the deck's service strings onto the disciplines above. */
export function disciplineFor(service: string): string | null {
  const s = service.toLowerCase();
  if (s.includes("website design")) return "website-design";
  if (s.includes("shopify")) return "shopify";
  if (s.includes("funnel")) return "funnels";
  if (s.includes("influencer") || s.includes("social media")) return "influencer";
  if (s.includes("youtube") || s.includes("viral") || s.includes("trending") || s.includes("brand promotion"))
    return "youtube";
  if (s.includes("full-service")) return "full-service";
  if (s.includes("google ads")) return "google-ads";
  if (s.includes("seo")) return "seo";
  return null;
}

const ROAS_BENCHMARK: Link = {
  label: "Ecommerce ROAS benchmarks",
  url: "https://superscale.ai/learn/roas-benchmarks-by-industry/",
};
const SHOPIFY_CVR: Link = {
  label: "Shopify conversion benchmarks",
  url: "https://www.growthsuite.net/resources/shopify-conversion-rate/complete-guide/benchmarks-by-industry",
};
const SEO_TIMELINE: Link = {
  label: "How long SEO takes (survey of 75 specialists)",
  url: "https://morningscore.io/how-long-does-seo-take/",
};
const LOCAL_RANKING: Link = {
  label: "Local search ranking factors",
  url: "https://whitespark.ca/local-search-ranking-factors/",
};
const YT_ALGORITHM: Link = {
  label: "How the YouTube algorithm ranks video",
  url: "https://vidiq.com/blog/post/understanding-youtube-algorithm/",
};

const ART = {
  roas: {
    slug: "what-is-a-good-roas-how-owner-operators-should-read-return-on-ad-spend",
    title: "What Is a Good ROAS? How Owner-Operators Should Read Return on Ad Spend",
  },
  cpl: {
    slug: "cost-per-lead-vs-cost-per-acquisition-which-number-should-an-owner-actually-run-on",
    title: "Cost Per Lead vs Cost Per Acquisition: Which Number Should an Owner Actually Run On?",
  },
  qualify: {
    slug: "how-to-qualify-leads-the-scoring-system-that-stops-owners-wasting-time-on-bad-fits",
    title: "How to Qualify Leads: The Scoring System That Stops Owners Wasting Time on Bad Fits",
  },
  reporting: {
    slug: "why-most-marketing-reporting-doesn-t-prove-anything",
    title: "Why Most Marketing Reporting Doesn't Prove Anything",
  },
  roi: {
    slug: "how-to-calculate-marketing-roi-and-why-most-agency-dashboards-never-tie-to-a-dollar",
    title: "How to Calculate Marketing ROI (And Why Most Agency Dashboards Never Tie to a Dollar)",
  },
  funnel: {
    slug: "what-is-a-sales-funnel-how-owner-led-companies-turn-demand-into-revenue",
    title: "What Is a Sales Funnel? How Owner-Led Companies Turn Demand Into Revenue",
  },
  revenueVsProfit: {
    slug: "revenue-vs-profit-which-number-should-your-marketing-be-held-to",
    title: "Revenue vs Profit: Which Number Should Your Marketing Be Held To?",
  },
  crm: {
    slug: "crm-automation-for-small-business-what-to-install-first-and-what-to-skip",
    title: "CRM Automation for Small Business: What to Install First, and What to Skip",
  },
  reactivate: {
    slug: "why-reactivating-old-leads-beats-buying-new-ones",
    title: "Why Reactivating Old Leads Beats Buying New Ones",
  },
  cac: {
    slug: "what-is-customer-acquisition-cost-and-what-should-yours-be",
    title: "What Is Customer Acquisition Cost — And What Should Yours Be?",
  },
  ltv: {
    slug: "how-to-calculate-customer-lifetime-value-and-use-it-to-set-your-acquisition-budget",
    title: "How to Calculate Customer Lifetime Value (And Use It to Set Your Acquisition Budget)",
  },
  formula: {
    slug: "the-revenue-formula-broken-down-how-owner-led-companies-turn-leads-into-predictable-revenue",
    title: "The Revenue Formula, Broken Down: How Owner-Led Companies Turn Leads Into Predictable Revenue",
  },
  diagnostic: {
    slug: "why-isn-t-my-marketing-generating-leads-a-diagnostic-for-owner-led-companies",
    title: "Why Isn't My Marketing Generating Leads? A Diagnostic For Owner-Led Companies",
  },
  spend: {
    slug: "how-much-should-a-small-business-spend-on-marketing",
    title: "How Much Should a Small Business Spend on Marketing?",
  },
  system: {
    slug: "why-a-marketing-plan-isn-t-the-same-as-a-marketing-system",
    title: "Why a Marketing Plan Isn't the Same as a Marketing System",
  },
  netRevenue: {
    slug: "net-revenue-the-number-owner-operators-should-actually-run-on",
    title: "Net Revenue: The Number Owner-Operators Should Actually Run On",
  },
} as const;

/**
 * Search-result copy: what Google shows, which is a different job from what the
 * page says.
 *
 * Written by hand rather than templated. A template cannot work here — the
 * " | Exchange Four Agency" suffix costs 23 characters of a ~60 character
 * budget, and "Punjabi Music Campaigns" is 23 on its own, so any formula that
 * fits the short client names overflows on the long ones.
 *
 * Titles are kept under 60 characters and descriptions between 120 and 158,
 * which is roughly where Google stops showing them. Neither is a ranking
 * factor — this is about whether the result is legible and worth clicking.
 *
 * Descriptions used to be `study.intro`, the deck's own verbatim text, which is
 * also rendered on the page under "Background". Reusing body copy as search
 * copy is the same mistake as the old target-keyword-as-description: they are
 * different audiences reading for different reasons.
 */
export const CASE_STUDY_META: Record<string, { title: string; description: string }> = {
  "frontline-guttering": {
    title: "Frontline Guttering: Site in 30 Days",
    description:
      "A new Sydney gutter cleaning business needed a website before it opened. Launched in 30 days, profitable in month one. See how it was built.",
  },
  "aop-consultancy": {
    title: "AOP Consultancy: 2,110 Enquiries",
    description:
      "How a Delhi NCR HR consultancy reached 46,500 monthly organic visits and 2,110 phone enquiries in six months of SEO and content work.",
  },
  "life-with-paint": {
    title: "Life with Paint: 3% Conversion Rate",
    description:
      "Australia's biggest paint-and-sip brand hit a 3% conversion rate on Shopify, against a 1.4% platform average. See the store build behind it.",
  },
  aquanutech: {
    title: "Aquanutech: Ecommerce Turnaround",
    description:
      "Sales had fallen from $70K a month to almost nothing. See what the diagnosis actually found, and how the store recovered inside three months.",
  },
  "no-fear-speaking": {
    title: "No Fear Speaking: Sales Funnel Build",
    description:
      "A bestselling public speaking book fronting a coaching practice. See the free-plus-shipping funnel and email automation built behind it.",
  },
  "joanna-vargas": {
    title: "Joanna Vargas: 433% ROAS",
    description:
      "A luxury skincare brand ranking beside Sephora and Estée Lauder on page one, at 433% return on ad spend. See the paid and organic approach.",
  },
  "jordan-samuel": {
    title: "Jordan Samuel: 675% ROAS",
    description:
      "675% return on ad spend and 344% organic traffic growth for a premium skincare brand, across 35+ simultaneous campaigns. See the work.",
  },
  churchbanners: {
    title: "ChurchBanners.com: 18× ROAS",
    description:
      "$220K in 90 days at 18× return on ad spend — four to five times the ecommerce benchmark. See the intent-led Google Ads structure behind it.",
  },
  "command-your-brand": {
    title: "Command Your Brand: 10× Leads",
    description:
      "A podcast PR agency went from one or two qualified leads a week to ten. See what changed in the ad account and on the landing pages.",
  },
  paytm: {
    title: "PayTM: 50M Views in 72 Hours",
    description:
      "50 million organic views in 72 hours for a PayTM commercial, with no paid spend at all. See the influencer seeding strategy behind it.",
  },
  "ability-school-nj": {
    title: "Ability School NJ: 921% More Visible",
    description:
      "A private school in Englewood, NJ made itself 921% more visible to local parents searching online. See the local SEO work that did it.",
  },
  alborzismiles: {
    title: "Alborzismiles: 43 Page-1 Keywords",
    description:
      "43 page-one keywords and 282% more page views for a two-location orthodontic practice in San Mateo. See the local SEO approach used.",
  },
  juicedeals: {
    title: "Juicedeals.com: Organic Search Build",
    description:
      "A wholesale fruit and juice supplier built organic search from nothing. See why the headline percentage matters less than who it brought in.",
  },
  drjspages: {
    title: "drjspages.com: 6,055 Subscribers",
    description:
      "A functional medicine practice grew traffic sharply and added 6,055 subscribers in six months. See the content-to-list-to-programme funnel.",
  },
  "eco-pro-plumbing": {
    title: "Eco-Pro Plumbing: 248% More Users",
    description:
      "248% more new users for a family-owned 24/7 plumbing firm. See how structured service-area pages won the local map results that matter.",
  },
  winebeercoolerdirect: {
    title: "WineBeerCoolerDirect: 222% Growth",
    description:
      "222% revenue growth in a single month for an appliance retailer, after a broken product feed was found and fixed. See the rebuild.",
  },
  "reliable-translations": {
    title: "Reliable Translations: 672 B2B Leads",
    description:
      "672 qualified B2B leads and six figures in closed revenue for a translation firm. See the Google Ads and SEO work behind the pipeline.",
  },
  "iskcon-desire-tree": {
    title: "ISKCON Desire Tree: 110M Views",
    description:
      "531,514 subscribers and 110 million views, with 43% arriving from YouTube's own recommendations. See how the channel was managed.",
  },
  "shayan-italia": {
    title: "Shayan Italia: 100M in 30 Days",
    description:
      "100 million views in 30 days plus coverage in six national outlets. See how a national anthem rendition was seeded and then amplified.",
  },
  "eagle-music": {
    title: "Eagle Music: 147K Subscribers",
    description:
      "Eagle Music grew from launch to 147,000 subscribers in under 14 months. See what actually drives subscriber growth on a new label channel.",
  },
  banggtown: {
    title: "BANGGTOWN: 12.5M Views",
    description:
      "12.5 million views and 191,000 shares on a single music video, across India, Pakistan and Vietnam. See the promotion approach behind it.",
  },
  livpure: {
    title: "Livpure: #CuttingPaani Campaign",
    description:
      "Livpure's #CuttingPaani campaign delivered 225,000+ views through video SEO and social seeding. See why reach, not orders, was the goal.",
  },
  "punjabi-music-trending": {
    title: "Punjabi Music: #1 India Trending",
    description:
      "Multiple Punjabi tracks placed in YouTube India's Trending Top 5. See why trending placement is a velocity problem, not a views problem.",
  },
};

export const CLIENT_NOTES: Record<string, ClientNote> = {
  "frontline-guttering": {
    about:
      "The business described itself as a specialist Sydney gutter cleaning company serving both commercial and residential property managers and owners — not homeowners alone, which matters, because property managers buy repeatedly and on contract. Alongside gutters it listed windows and pressure washing, and published its process as four steps: quote, schedule, deliver, remove debris.",
    aboutSource: { label: "frontlineguttering.com.au", archivedYear: "2023" },
    reading: {
      text: "The figure to weigh here is not the 30 days, it is “profitable in month one” against a launch with no brand, no reviews and no ranking history. For a local service business the fastest available lever is Google Business Profile rather than the website itself — local search practitioners rank profile signals as the single most influential set of local ranking factors, and profile-led local work typically shows movement in weeks where national SEO takes many months.",
      links: [LOCAL_RANKING, SEO_TIMELINE],
    },
    relatedReading: [ART.spend, ART.system],
  },

  "aop-consultancy": {
    about:
      "AOP describes itself as delivering affordable human resources and recruiting services to small and medium-sized businesses across Delhi NCR, under the banner “outsource human resource solutions.” Its published services extend past recruitment into business communication skills training — a spread that widens the range of search terms a buyer might arrive on.",
    aboutSource: { label: "aopconsultancy.in", archivedYear: "2023" },
    reading: {
      text: "Six months is the honest part of this result. In a survey of 75 SEO specialists, 82% put the point at which organic traffic measurably increases at around six months, with full effect at twelve to twenty-four — so a #1 ranking and 46,500 monthly sessions inside a six-month engagement is at the fast end of a normal curve, not outside it. The number that converts to money is the 2,110 phone enquiries.",
      links: [SEO_TIMELINE],
    },
    relatedReading: [ART.cpl, ART.diagnostic],
  },

  "life-with-paint": {
    about:
      "Life with Paint ran weekly paint-and-sip classes and called itself Australia's most popular group painting experience, having by its own count hosted hundreds of classes for thousands of students. It sold to two distinct audiences from one storefront — individuals booking a night out, and brands booking private corporate classes — plus online classes.",
    aboutSource: { label: "lifewithpaint.com.au", archivedYear: "2019" },
    reading: {
      text: "A 3% conversion rate reads as unremarkable until you place it: Littledata puts the average Shopify store at 1.4%, with anything above roughly 3.2% in the top fifth of stores. Doing that while selling a scheduled, in-person experience rather than a shippable product is harder again, because the buyer has to commit to a date as well as a purchase.",
      links: [SHOPIFY_CVR],
    },
    relatedReading: [ART.formula, ART.ltv],
  },

  aquanutech: {
    about:
      "AquaNuTech sells eco-friendly kitchen water products — instant hot and cold water taps, filtration faucets and filtration systems — direct to consumers through Shopify. It is a considered purchase with an installation dimension, which puts more weight on product information and pricing accuracy than an impulse category would.",
    aboutSource: { label: "aquanutech.com" },
    reading: {
      text: "This one is worth reading as a recovery rather than a growth story: the deck records sales falling from $70K a month to almost nothing over a year, with pricing errors on the site, structural faults in the ad account and a misconfigured product feed. Note the headline and the key figure disagree — the page headline says 400% revenue growth, the key result says +206% sales in three months. Both appear as the deck recorded them.",
      links: [ROAS_BENCHMARK],
    },
    relatedReading: [ART.reporting, ART.revenueVsProfit],
  },

  "no-fear-speaking": {
    about:
      "No Fear Speaking is a book by Joe Yazbeck, sold alongside his executive coaching practice, Prestige Leadership Advisors. The offer is a bestselling book at the front and high-value leadership training behind it — the structure a funnel is built for, since the book's job is to identify buyers cheaply rather than to make money itself.",
    aboutSource: { label: "nofearspeaking.com", archivedYear: "2023" },
    reading: {
      text: "A free-plus-shipping offer is not priced to profit. It exists to convert a stranger into a buyer at near-zero friction, because someone who has paid anything at all behaves differently from someone who downloaded a PDF. Everything after that — the upsells, the downsells, the bundles — is where the economics actually sit, which is why funnel results have to be read across the whole sequence rather than at the first step.",
      links: [],
    },
    relatedReading: [ART.funnel, ART.ltv],
  },

  "joanna-vargas": {
    about:
      "Joanna Vargas is a luxury skincare and spa brand operating salons in New York and Los Angeles alongside a product range sold online. That combination is unusual to market: the same search terms are contested by global beauty houses with far larger budgets, while the salon side competes locally on reputation.",
    aboutSource: { label: "joannavargas.com" },
    reading: {
      text: "433% ROAS means roughly $4.33 back for every dollar of ad spend. Placed against benchmark, that sits at the upper end of normal rather than in another league — large-scale datasets put average ecommerce Google Ads ROAS somewhere between 3.3× and 4.2×. The more interesting claim is the organic one: ranking on page one against Sephora and Estée Lauder is a visibility position budget alone does not buy.",
      links: [ROAS_BENCHMARK],
    },
    relatedReading: [ART.roas, ART.reporting],
  },

  "jordan-samuel": {
    reading: {
      text: "675% ROAS is roughly $6.75 returned per dollar spent — against average ecommerce Google Ads performance of about 3.3× to 4.2×, that is comfortably above benchmark. Read it together with the 35+ campaigns running simultaneously, though: that many campaigns is a structural choice, and it only pays when each one is tightly scoped enough to be judged on its own numbers.",
      links: [ROAS_BENCHMARK],
    },
    relatedReading: [ART.roas, ART.cac],
  },

  churchbanners: {
    about:
      "ChurchBanners.com prints custom banners, flags, backdrops and displays for churches, on both fabric and vinyl. Its own copy — “we know Sunday mornings” — points at what makes the category unusual: demand is tied to a calendar of services and seasons, so the buying window for any given design opens and closes on a date.",
    aboutSource: { label: "churchbanners.com", archivedYear: "2024" },
    reading: {
      text: "18× return on ad spend is the outlier in this whole set. Average ecommerce Google Ads ROAS runs about 3.3× to 4.2×, so this is four to five times benchmark, and $28 per conversion against $220K of revenue in ninety days is what makes it hold together. One caution: the deck's own summary block for this study contains another client's figures entirely, so the tiles above are the numbers we publish.",
      links: [ROAS_BENCHMARK],
    },
    relatedReading: [ART.roas, ART.cpl],
  },

  "command-your-brand": {
    about:
      "Command Your Brand books founders and CEOs onto podcasts, describing its work as running from message architecture through to show placement. The buyer is an individual executive rather than a company, and the product is authority — which makes lead quality far more important than lead volume, since the sales conversation is a considered one.",
    aboutSource: { label: "commandyourbrand.com" },
    reading: {
      text: "One to ten qualified leads a week is a tenfold change, but the number worth holding is the weekly rate, not the multiple. At one or two a week a pipeline cannot be forecast — there is not enough volume for a close rate to mean anything. At ten a week it can be. That shift from unpredictable to measurable is usually worth more to an owner than the raw increase.",
      links: [],
    },
    relatedReading: [ART.qualify, ART.formula],
  },

  paytm: {
    about:
      "Paytm is one of India's largest consumer payments platforms, covering UPI transfers, mobile recharges and bill payments, and extending into ticketing for flights, trains, buses, films and events. At that scale a campaign is not trying to create awareness — it is competing for attention against everything else on a feed.",
    aboutSource: { label: "paytm.com" },
    reading: {
      text: "Fifty million views in seventy-two hours is a distribution result, not a content one. The deck is explicit that these were organic rather than paid — which is the harder version, because paid views can be bought to a deadline and organic ones cannot. Note also that this study's tile and its key-metrics line disagree on what the 100% figure refers to; both appear as the deck recorded them.",
      links: [],
    },
    relatedReading: [ART.reporting, ART.roi],
  },

  "ability-school-nj": {
    about:
      "Ability School is a private school in Englewood, New Jersey, teaching children from age four to fourteen across preschool, lower school, elementary and middle school, with a self-paced approach at its centre. Enrolment marketing has one hard constraint no amount of budget removes: parents decide on an academic calendar, so the year has a small number of windows that matter.",
    aboutSource: { label: "abilityschoolnj.org" },
    reading: {
      text: "A 921% rise in discovery is a visibility figure, and for a school with a fixed catchment that is most of the battle — the audience is parents within driving distance, so the ceiling is geographic rather than budgetary. Local practitioners consistently rank Google Business Profile signals as the most influential factor in local results, and profile-led work tends to move faster than broader SEO.",
      links: [LOCAL_RANKING, SEO_TIMELINE],
    },
    relatedReading: [ART.diagnostic, ART.spend],
  },

  alborzismiles: {
    about:
      "Alborzi Orthodontics is a two-orthodontist practice — Alexa Alborzi, DDS, MDS and Schuyler Tang, DDS, MDS — offering Invisalign, metal and clear braces from San Mateo and Half Moon Bay, and leading with a free smile assessment. Orthodontics is a high-value, once-in-a-lifetime purchase researched heavily and bought locally, which puts almost all the weight on being found in the right town.",
    aboutSource: { label: "alborzismiles.com" },
    reading: {
      text: "Forty-three page-one keywords matters more than the traffic figure beside it, because orthodontic search is a small set of high-intent phrases attached to place names — treatment plus town, repeated across a catchment. Ranking broadly across that set is what fills a diary. Google Business Profile signals are rated the strongest lever in local results, which is where a practice with two locations has to compete twice.",
      links: [LOCAL_RANKING],
    },
    relatedReading: [ART.cpl, ART.ltv],
  },

  juicedeals: {
    about:
      "Juicedeals trades as Schare & Associates, supplying frozen fruits and vegetables, juice concentrates, purées, dried fruit and nuts to the trade. Its pitch is explicitly about surplus — helping suppliers move excess inventory and offering buyers stock below market price — so the demand it serves is opportunistic and the search terms are specific product and volume queries rather than brand ones.",
    aboutSource: { label: "juicedeals.com" },
    reading: {
      text: "4,545% organic growth is the largest percentage in this set and also the least informative, because percentage growth from a near-zero base is arithmetic rather than achievement. The substance is what it grew into: a wholesale food buyer searching for a specific concentrate in a specific volume is close to purchase, and a small number of those queries is worth a great deal of consumer traffic.",
      links: [SEO_TIMELINE],
    },
    relatedReading: [ART.reporting, ART.cpl],
  },

  drjspages: {
    about:
      "Dr Jonathan Spages, DC practises functional medicine in Florida with a focus on reversing type 2 diabetes, publishing around A1c reduction, weight loss and reducing medication. The content is health information sold alongside paid programmes, which is a category held to a higher evidential bar by search engines than most — medical topics attract more scrutiny, not less.",
    aboutSource: { label: "drjspages.com" },
    reading: {
      text: "7,000% traffic growth and 6,055 subscribers in six months belong together: the traffic is the top of a funnel and the subscribers are the only part with any value attached. In a health practice the sequence is content, then list, then paid programme — and the list is where an owner should be looking, because traffic that never leaves an email address never becomes anything.",
      links: [SEO_TIMELINE],
    },
    relatedReading: [ART.funnel, ART.reactivate],
  },

  "eco-pro-plumbing": {
    about:
      "Eco-Pro Plumbing is a family-owned firm covering residential, commercial and industrial work, offering 24/7 emergency service, drain cleaning, repairs, installation and camera inspections. Emergency trades have an unusual search profile: the customer is not comparing options, they need someone now, and whoever appears in the local results at that moment usually gets the call.",
    aboutSource: { label: "ecoproplumbing.ca", archivedYear: "2024" },
    reading: {
      text: "248% more new users is the traffic figure, but structured service-area content is the part that does the work here — a page for each city and municipality served, because a homeowner searches with their own town attached. Local search practitioners rank Google Business Profile signals as the most influential factor in local results, and for emergency trades the map pack is very often the entire market.",
      links: [LOCAL_RANKING],
    },
    relatedReading: [ART.diagnostic, ART.spend],
  },

  winebeercoolerdirect: {
    about:
      "WineBeerCoolerDirect sold wine fridges, kegerators, commercial kegerators, freezers and outdoor refrigeration as an authorised retailer for the major brands, competing on a price-match guarantee and free shipping. Selling other manufacturers' appliances means the product feed is the shop front — if prices or availability are wrong there, the advertising is wrong with them.",
    aboutSource: { label: "winebeercoolerdirect.com", archivedYear: "2022" },
    reading: {
      text: "Rebuilding from zero in a month is the claim, and in an authorised-retailer model the cause is usually mundane: a broken Merchant Center feed advertises the wrong products at the wrong prices, and no amount of budget fixes that. Note this study's key-metrics block disagrees with its own figure tiles in the source deck; the tiles above are what we publish.",
      links: [ROAS_BENCHMARK],
    },
    relatedReading: [ART.reporting, ART.roi],
  },

  "reliable-translations": {
    about:
      "The company serves a broader base than the phrase “translation services” suggests: its own site lists businesses, government, healthcare, schools and law firms, in “any language.” It also sells on precision rather than speed, leading with “honest, detail-oriented and precise translations.” Both facts shape what the campaign had to target — buyers in those sectors search deliberately, often with compliance or legal exposure behind the request, and they compare on credibility before price.",
    aboutSource: { label: "reliabletranslations.com" },
    reading: {
      text: "672 qualified leads is the figure to read carefully, because “qualified” is doing the work. Volume alone tells an owner nothing — what matters is the share of enquiries a salesperson would accept and what each costs to produce. A pipeline closing six figures from 672 leads is a different business from one needing ten times the volume for the same result.",
      links: [],
    },
    relatedReading: [ART.qualify, ART.cpl],
  },

  // ---- YouTube credential deck ----

  "iskcon-desire-tree": {
    about:
      "ISKCON Desire Tree publishes devotional and spiritual content for a worldwide Hindu audience. Religious content has an unusual advantage on YouTube: the audience returns on a rhythm — daily practice, festivals, observances — so watch time accumulates steadily rather than spiking and collapsing the way one-off viral content does.",
    aboutSource: { label: "ExchangeFour YouTube credential deck" },
    reading: {
      text: "Read the traffic breakdown before the view count. Suggested Videos accounts for 43% of views here, and suggested traffic is the platform choosing to recommend the channel rather than anyone finding it deliberately — which is the outcome channel management is actually aiming at. It also explains why 470 million watch-time minutes is the more meaningful number than 110 million views: the recommendation system optimises for whether viewers stay.",
      links: [YT_ALGORITHM],
    },
    relatedReading: [ART.system],
  },

  "shayan-italia": {
    about:
      "Shayan Italia is a musician whose piano rendition of the Indian national anthem became the asset behind this campaign. National-anthem content carries built-in reach — the audience is a country rather than a genre — but it is also time-bound, since interest concentrates around patriotic occasions.",
    aboutSource: { label: "ExchangeFour YouTube credential deck" },
    reading: {
      text: "The press coverage is the part that distinguishes this from a paid-reach result. Six outlets — Times of India, The Hindu, The Statesman, Deccan Chronicle, Outlook India, Mumbai Live — covered it, and earned coverage feeds views that advertising cannot buy: a reader arriving from a newspaper article watches differently from someone served an ad. 208 million watch-time minutes against 101 million views means most viewers stayed for more than a single pass.",
      links: [YT_ALGORITHM],
    },
    relatedReading: [ART.reporting],
  },

  "eagle-music": {
    about:
      "Eagle Music is a music label publishing to YouTube, where a catalogue is the asset and the channel is the shop front. Label channels grow differently from creator channels: releases arrive in batches, and the recommendation system has to learn what the channel is about from a catalogue rather than a personality.",
    aboutSource: { label: "ExchangeFour YouTube credential deck" },
    reading: {
      text: "147,000 subscribers inside fourteen months from a standing start is the figure that matters more than the view count, because subscribers are the platform's signal that a channel is worth resurfacing. Views can be bought; a subscription is a viewer choosing to see the next release. The recommendation system weighs whether people return, which is what makes subscriber growth on a launch channel the harder half.",
      links: [YT_ALGORITHM],
    },
    relatedReading: [ART.system],
  },

  banggtown: {
    about:
      "BANGGTOWN is a music act whose promotion here centred on a single video rather than a channel. Single-asset campaigns are judged differently from channel management: there is no catalogue to compound, so everything depends on how far one piece of content travels before attention moves on.",
    aboutSource: { label: "ExchangeFour YouTube credential deck" },
    reading: {
      text: "191,000 shares against 12.5 million views is the ratio worth noting — roughly one share for every 65 viewers, which is what distribution looks like when an audience does the distributing. The deck records India, Pakistan and Vietnam as the top territories, meaning the video crossed language markets rather than saturating one. The 84,000 new subscribers are the residue: the part of a one-off campaign that persists after it.",
      links: [YT_ALGORITHM],
    },
    relatedReading: [ART.reporting],
  },

  livpure: {
    about:
      "Livpure is an Indian consumer appliance brand best known for water purifiers. The campaign recorded here, #CuttingPaani, is brand advertising rather than direct response — the objective is that a category becomes associated with a name, which is measured in reach and recall rather than in orders.",
    aboutSource: { label: "ExchangeFour YouTube credential deck" },
    reading: {
      text: "225,000 views is modest beside the other campaigns on this list, and that is a function of objective rather than performance. A hashtag brand campaign is not trying to accumulate a channel's watch time — it is trying to attach a phrase to a product for a defined period. The deck records the work as video SEO plus social seeding, which is the combination used when a video has to be findable after the campaign window closes rather than only during it.",
      links: [YT_ALGORITHM],
    },
    relatedReading: [ART.reporting],
  },

  "punjabi-music-trending": {
    about:
      "This entry covers Punjabi-language music releases promoted as a genre rather than a single client, with the objective of placing tracks in YouTube India's Trending list. Trending is a ranked, national, time-limited surface — a placement lasts hours or days, and the competition is every other release in the country that week.",
    aboutSource: { label: "ExchangeFour YouTube credential deck" },
    reading: {
      text: "Trending placement is not a metric a channel controls directly. YouTube assembles it from velocity — how fast views, engagement and shares arrive relative to a video's normal pattern — so getting there is a question of concentrating attention into the first hours after release rather than accumulating it over weeks. Doing that repeatedly across a genre, as the deck records, is a distribution capability rather than a single result.",
      links: [YT_ALGORITHM],
    },
    relatedReading: [ART.system],
  },
};
