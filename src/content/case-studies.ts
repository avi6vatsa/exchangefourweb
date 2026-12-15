/**
 * Client case studies.
 *
 * Transcribed from the two source decks in `case studies/` — the 17-study client
 * deck and the YouTube credential deck. This file is generated data, not prose:
 * every value here is a published claim about a real client, so it is kept
 * verbatim from the source rather than rewritten.
 *
 * Deliberately a typed module rather than Supabase. The shape is rigid, so the
 * compiler catches a missing field; these pages can be statically generated,
 * unlike /blog which is force-dynamic because the SEO pipeline publishes into
 * it; and the `pages` table belongs to that pipeline, not to us.
 *
 * Three studies carry known errors in the source decks — ChurchBanners.com,
 * PayTM and WineBeerCoolerDirect. Where a deck contradicts itself the figure
 * tiles were taken as authoritative, since they are per-page and were
 * internally consistent in 15 of 17 cases. Those three are published as-is by
 * decision, not oversight.
 */

export type Metric = { value: string; label: string };

export type CaseStudy = {
  slug: string;
  /** Display order, matching the source deck's numbering. */
  order: number;
  client: string;
  /** Null for the YouTube campaigns, which the deck lists without a website. */
  domain: string | null;
  /**
   * The client's site no longer exists, so the domain renders as plain text
   * rather than a link. Checked 2026-09-07: three have no DNS record at all and
   * one answers 410 Gone. Linking a prospect to a dead page from a credibility
   * section costs more than the missing link does.
   */
  domainInactive?: true;
  headline: string;
  intro: string;
  industry: string;
  service: string;
  keyResult: Metric;
  metrics: Metric[];
  /** Empty for the YouTube campaigns — that deck has no challenge/solution split. */
  challenge: string[];
  solution: string[];
  quote: { text: string; attribution: string | null } | null;
  /** Screenshot from the deck, where one exists. 10 of 23 have one. */
  image: string | null;
  /** Extra blocks that only some studies have: traffic breakdown, media coverage. */
  extras?: { title: string; items: string[] }[];
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "frontline-guttering",
    order: 1,
    client: "Frontline Guttering",
    domain: "frontlineguttering.com.au",
    // no DNS record as of 2026-09-07.
    domainInactive: true,
    headline: "Brand New. Profitable From Day One.",
    intro: "A brand-new gutter cleaning business servicing New South Wales. They needed a professional web presence built fast — with zero existing brand equity.",
    industry: "Home Services",
    service: "Website Design",
    keyResult: { value: "30", label: "Days to launch a complete website" },
    metrics: [
      { value: "30", label: "Days to launch a complete website" },
      { value: "Month 1", label: "Profitable in their first full month open" },
      { value: "100%", label: "Custom build — no templates used" },
      { value: "Day 1", label: "SEO-ready from launch" },
    ],
    challenge: [
      "Zero online presence — launching from scratch",
      "Tight 30-day launch deadline before doors opened",
      "Budget constraints typical of a new small business",
      "Competitive local services market in NSW",
    ],
    solution: [
      "Fully custom website designed and developed in under 30 days",
      "Conversion-focused layout with clear service area targeting",
      "Trust signals: reviews, credentials, and strong CTAs on every page",
      "On-page SEO optimized from day one for local search visibility",
    ],
    quote: { text: "We went from idea to profitable business in 30 days. Exchange Four made the impossible feel routine.", attribution: "Frontline Guttering, NSW" },
    image: "/case-studies/frontline-guttering.webp",
  },
  {
    slug: "aop-consultancy",
    order: 2,
    client: "AOP Consultancy",
    domain: "aopconsultancy.in",
    headline: "46,500 Monthly Organic Visitors. Page 1 Dominance.",
    intro: "A recruitment consulting firm based in India targeting the highly competitive HR outsourcing market. Engaged Exchange Four for a 6-month SEO and content strategy.",
    industry: "HR / Recruitment",
    service: "SEO + Content Creation",
    keyResult: { value: "2,110", label: "Phone inquiries in 3 months" },
    metrics: [
      { value: "2,110", label: "Phone inquiries in 3 months" },
      { value: "#1", label: "Google ranking: \"HR Consultancy Gurgaon\"" },
      { value: "46.5K", label: "Monthly organic sessions" },
      { value: "6mo", label: "Campaign duration to achieve results" },
    ],
    challenge: [
      "Low organic visibility in a competitive B2B market",
      "No content strategy — publishing inconsistently",
      "Target keyword \"HR Consultancy in Gurgaon\" dominated by larger firms",
      "Minimal phone inquiry volume from digital channels",
    ],
    solution: [
      "Comprehensive SEO audit and technical optimization",
      "Strategic content creation and cross-platform posting",
      "Targeted keyword strategy focused on high-intent local terms",
      "Google Business Profile optimization and citation building",
    ],
    quote: { text: "We reached more potential clients in 3 months than we had in the previous year. The SEO results completely transformed our business development pipeline.", attribution: "AOP Consultancy, India" },
    image: "/case-studies/aop-consultancy.webp",
  },
  {
    slug: "life-with-paint",
    order: 3,
    client: "Life with Paint",
    domain: "lifewithpaint.com.au",
    // no DNS record as of 2026-09-07.
    domainInactive: true,
    headline: "Australia's Most Popular Painting Experience — Built to Convert.",
    intro: "Life with Paint is Australia's leading group painting experience brand. They needed a Shopify store that matched their premium positioning and included a class booking system.",
    industry: "Ecommerce / Experiences",
    service: "Shopify Development + SEO",
    keyResult: { value: "3%", label: "Average conversion rate across all traffic" },
    metrics: [
      { value: "3%", label: "Average conversion rate across all traffic" },
      { value: "2×", label: "Website traffic growth via SEO" },
      { value: "54,699", label: "Delighted students booked on platform" },
      { value: "2,184", label: "Brilliant painting workshops facilitated" },
    ],
    challenge: [
      "Outdated website not reflecting brand premium positioning",
      "No integrated booking system for painting classes",
      "Poor conversion rate despite strong brand recognition",
      "Disconnected ecommerce and events experience",
    ],
    solution: [
      "Full Shopify store redesign with premium UX",
      "Custom booking system integration for public and private classes",
      "Social proof strategy — leveraged Australia-wide reach on homepage",
      "SEO content strategy: 2,000 words of new content per week",
    ],
    quote: { text: "Exchange Four understood our brand vision immediately. The new store is beautiful and it actually converts visitors into bookings at a rate we've never seen before.", attribution: "Life with Paint, Australia" },
    image: "/case-studies/life-with-paint.webp",
  },
  {
    slug: "aquanutech",
    order: 4,
    client: "Aquanutech.com",
    domain: "aquanutech.com",
    headline: "400% Revenue Growth in 3 Months.",
    intro: "Aquanutech sells premium faucet and water filtration products via Shopify. They came to Exchange Four with sales that had collapsed from $70K/month to nearly zero over 12 months.",
    industry: "Ecommerce / Faucets",
    service: "Full-Service Marketing",
    keyResult: { value: "+206%", label: "Sales increase in 3 months" },
    metrics: [
      { value: "+206%", label: "Sales increase in 3 months" },
      { value: "+93%", label: "Session growth across the store" },
      { value: "+53%", label: "Conversion rate improvement" },
      { value: "+400%", label: "Revenue growth vs prior period" },
    ],
    challenge: [
      "Sales crashed from $70K/month to $0 over 12 months",
      "Incorrect product pricing displayed on website",
      "Google Ads campaigns running with major structural bugs",
      "Google Merchant Center misconfigured — wrong products advertised",
      "No working analytics or conversion tracking",
    ],
    solution: [
      "Deep analysis identified root causes: pricing errors + Ads bugs",
      "Rebuilt Google Ads campaigns and fixed Merchant Center feed",
      "Implemented correct analytics and conversion tracking infrastructure",
      "Launched Facebook and Instagram ad campaigns",
      "Conversion rate optimization across all key landing pages",
    ],
    quote: { text: "Exchange Four turned a stalled ecommerce store into a growth machine. The results exceeded every benchmark we set.", attribution: "Aquanutech, USA" },
    image: "/case-studies/aquanutech.webp",
  },
  {
    slug: "no-fear-speaking",
    order: 5,
    client: "No Fear Speaking",
    domain: "nofearspeaking.com",
    headline: "A Complete Sales Machine Built Around a Best-Selling Book.",
    intro: "No Fear Speaking is one of the world's top-ranked books on public speaking. Exchange Four built a full Free + Shipping sales funnel with automated upsells and retargeting.",
    industry: "Publishing / Online Course",
    service: "Sales Funnel + Email Automation",
    keyResult: { value: "#1", label: "Ranked book on public speaking globally" },
    metrics: [
      { value: "#1", label: "Ranked book on public speaking globally" },
      { value: "50K+", label: "Copies sold through the funnel system" },
      { value: "3-Step", label: "OTO sequence driving average order value up" },
      { value: "1M+", label: "Readers reached across 5 continents" },
    ],
    challenge: [
      "Book had no digital sales funnel — leaving revenue on the table",
      "No email automation to convert readers into course buyers",
      "Zero paid retargeting strategy in place",
      "Manual fulfillment process not scalable for digital growth",
    ],
    solution: [
      "Free + Shipping funnel: capture buyer intent at near-zero friction",
      "Multi-step upsell sequence: OTOs, downsells, and bundles",
      "Full email automation: welcome, nurture, and conversion sequences",
      "Facebook and Instagram retargeting campaigns for cart abandonment",
    ],
    quote: { text: "The funnel Exchange Four built turned my book into a full business system. It runs while I sleep.", attribution: "No Fear Speaking" },
    image: "/case-studies/no-fear-speaking.webp",
  },
  {
    slug: "joanna-vargas",
    order: 6,
    client: "Joanna Vargas",
    domain: "joannavargas.com",
    headline: "433% ROAS. Beat Sephora in Google Search.",
    intro: "Joanna Vargas is a luxury skincare brand competing against Sephora, Estée Lauder, and other giants. Exchange Four ran Google Ads and SEO for 18 months.",
    industry: "Beauty & Skincare",
    service: "Google Ads + SEO",
    keyResult: { value: "433%", label: "Google Ads return on ad spend" },
    metrics: [
      { value: "433%", label: "Google Ads return on ad spend" },
      { value: "+133%", label: "Organic leads from SEO" },
      { value: "+293%", label: "Organic traffic year-over-year" },
      { value: "Page 1", label: "Beating Sephora & Estée Lauder on Google" },
    ],
    challenge: [
      "Competing against massive budgets from Sephora, Estée Lauder",
      "High cost-per-click in luxury beauty category",
      "Organic traffic lagging — dominated by established players",
      "Ad spend scaling without proportional ROAS improvement",
    ],
    solution: [
      "Restructured Google Ads campaigns around high-intent buyer keywords",
      "Doubled ad spend while engineering ROAS improvements simultaneously",
      "6-month SEO content strategy targeting competitor-owned keywords",
      "Conversion landing page optimization focused on skincare shoppers",
    ],
    quote: { text: "We doubled our ad spend and our ROAS went up. That's almost unheard of in this industry. Exchange Four's approach is unlike any agency we've worked with.", attribution: "Joanna Vargas Skincare" },
    image: "/case-studies/joanna-vargas.webp",
  },
  {
    slug: "jordan-samuel",
    order: 7,
    client: "Jordan Samuel",
    domain: "jordansamuel.com",
    // 410 Gone as of 2026-09-07.
    domainInactive: true,
    headline: "675% ROAS. 344% Organic Traffic Growth.",
    intro: "Jordan Samuel is a premium skincare brand with a growing direct-to-consumer channel. Exchange Four managed Google Ads and SEO over a 9-month engagement.",
    industry: "Beauty & Skincare",
    service: "Google Ads + SEO",
    keyResult: { value: "675%", label: "Return on Google Ads spend" },
    metrics: [
      { value: "675%", label: "Return on Google Ads spend" },
      { value: "+344%", label: "Organic traffic increase" },
      { value: "12.8K", label: "Paid clicks driving $90.5K conversion value" },
      { value: "35+", label: "Active campaigns managed simultaneously" },
    ],
    challenge: [
      "Underperforming Google Ads with low optimization score (82.6%)",
      "Organic search traffic not growing — missing keyword opportunities",
      "Limited paid search structure across only 2 campaigns",
      "No systematic approach to ad spend scaling",
    ],
    solution: [
      "Complete Google Ads rebuild: 35+ campaigns across search & shopping",
      "Aggressive keyword expansion targeting niche skincare terms",
      "Technical SEO overhaul and ongoing content optimization",
      "Shopping feed optimization for Google Merchant Center",
    ],
    quote: { text: "The Google Ads results speak for themselves. 675% ROAS is something we never thought possible in skincare.", attribution: "Jordan Samuel, Skincare" },
    image: "/case-studies/jordan-samuel.webp",
  },
  {
    slug: "churchbanners",
    order: 8,
    client: "ChurchBanners.com",
    domain: "churchbanners.com",
    headline: "$220K Generated in 90 Days at 18× ROAS.",
    intro: "ChurchBanners.com serves Christian communities with custom church signage. Exchange Four ran a precision Google PPC campaign with exceptional results.",
    industry: "Ecommerce / Religious",
    service: "Google Ads (PPC)",
    keyResult: { value: "$220K", label: "Revenue generated in 3 months" },
    metrics: [
      { value: "$220K", label: "Revenue generated in 3 months" },
      { value: "18×", label: "Return on Ad Spend (ROAS)" },
      { value: "457+", label: "Conversions in 3 months" },
      { value: "$28", label: "Cost per conversion achieved" },
    ],
    challenge: [
      "Seasonal and niche audience with limited reach",
      "Previous campaigns not optimized for ecommerce conversion",
      "High competition for church supply keywords",
      "Cost per conversion too high to be profitable at scale",
    ],
    solution: [
      "Intent-focused keyword strategy targeting ready-to-buy searches",
      "Shopping campaigns with optimized product feed and bid strategy",
      "Landing page and checkout optimization for religious buyers",
      "Negative keyword refinement to eliminate wasted spend",
    ],
    quote: { text: "$220,000 in 3 months from a $12,000 ad spend. Exchange Four delivered results we didn't think were achievable.", attribution: "ChurchBanners.com" },
    image: "/case-studies/churchbanners.webp",
  },
  {
    slug: "command-your-brand",
    order: 9,
    client: "Command Your Brand",
    domain: "commandyourbrand.com",
    headline: "1→10 Leads Per Week. $150K Revenue in Month One.",
    intro: "Command Your Brand is a premium podcast PR agency helping business leaders get featured on top podcasts. Exchange Four took over their underperforming Google Ads account.",
    industry: "Podcast PR Agency",
    service: "Google Ads",
    keyResult: { value: "10–12", label: "Qualified leads per week (was 1–2)" },
    metrics: [
      { value: "10–12", label: "Qualified leads per week (was 1–2)" },
      { value: "120", label: "Qualified leads in first engagement" },
      { value: "$150K+", label: "Revenue closed in first month" },
      { value: "$237", label: "Cost per conversion" },
    ],
    challenge: [
      "Only 1–2 qualified leads per week — insufficient for growth targets",
      "23 campaigns running simultaneously with no coherent structure",
      "High cost per conversion with low lead quality",
      "Campaigns never paused or optimized — just accumulating spend",
    ],
    solution: [
      "Full Google Ads audit and campaign restructure across all 23 campaigns",
      "Removed low-performing campaigns; consolidated into high-intent groups",
      "Bid strategy overhaul: shifted to target CPA with conversion tracking",
      "Landing page optimization for B2B service lead generation",
    ],
    quote: { text: "We went from 1 lead a week to 10-12 overnight. Exchange Four restructured everything and the results were immediate.", attribution: "Command Your Brand" },
    image: "/case-studies/command-your-brand.webp",
  },
  {
    slug: "paytm",
    order: 10,
    client: "PayTM",
    domain: "paytm.com",
    headline: "50 Million Views in 72 Hours.",
    intro: "PayTM wanted to amplify their latest TV commercial across social media platforms using an influencer-driven approach for maximum organic reach and engagement.",
    industry: "Fintech / Payments",
    service: "Social Media — Influencer Campaign",
    keyResult: { value: "50M+", label: "Video views achieved" },
    metrics: [
      { value: "50M+", label: "Video views achieved" },
      { value: "72hrs", label: "Campaign duration to hit milestone" },
      { value: "100%", label: "Revenue closed in first month" },
      { value: "Top 3", label: "Trending on Facebook India during campaign" },
    ],
    challenge: [
      "TV commercial needed extended digital life beyond broadcast",
      "Required rapid, mass-scale organic engagement — not paid views",
      "Target: tens of millions of views within a short window",
      "Engagement quality (shares, comments) as important as raw views",
    ],
    solution: [
      "Deployed multi-platform influencer network across Facebook and YouTube",
      "Organic seeding strategy creating viral sharing momentum",
      "Real-time monitoring and amplification of highest-performing content",
      "Engagement-first approach: comments, shares and reactions prioritized",
    ],
    quote: { text: "50 million organic views in 72 hours is extraordinary. Exchange Four's influencer network and execution were flawless.", attribution: "PayTM Marketing Team" },
    image: "/case-studies/paytm.webp",
  },
  {
    slug: "ability-school-nj",
    order: 11,
    client: "Ability School NJ",
    domain: "abilityschoolnj.org",
    headline: "921% More Students Discovering the School Online.",
    intro: "Ability School is a private K-12 school in New Jersey. Exchange Four ran an SEO campaign to increase organic visibility and drive enrollment inquiry volume.",
    industry: "K-12 Education",
    service: "SEO",
    keyResult: { value: "+921%", label: "Increase in new users" },
    metrics: [
      { value: "+921%", label: "Increase in new users" },
      { value: "+997%", label: "Sessions per user growth" },
      { value: "+930%", label: "Page views increase" },
      { value: "94%", label: "New visitor share achieved" },
    ],
    challenge: [
      "Very low organic search visibility for local school searches",
      "Website not optimized for parent-intent search queries",
      "Competing against larger public schools with established online presence",
      "Minimal inbound inquiry volume from digital channels",
    ],
    solution: [
      "Technical SEO overhaul of the school website",
      "Content strategy targeting parent-intent keywords",
      "Local SEO: Google Business Profile + citation building",
      "Ongoing monthly content and link-building program",
    ],
    quote: { text: "We've never seen traffic numbers like this. Parents are now finding us organically and enrollment inquiries have been transformed.", attribution: "Ability School NJ" },
    image: "/case-studies/ability-school-nj.webp",
  },
  {
    slug: "alborzismiles",
    order: 12,
    client: "Alborzismiles",
    domain: "alborzismiles.com",
    headline: "43 Keywords on Page 1. 282% More Page Views.",
    intro: "Alborzismiles is a dental practice competing in a saturated local healthcare market. Exchange Four ran an aggressive SEO campaign over 8 months.",
    industry: "Healthcare / Dental",
    service: "SEO",
    keyResult: { value: "+114%", label: "Users growth year-over-year" },
    metrics: [
      { value: "+114%", label: "Users growth year-over-year" },
      { value: "+282%", label: "Page views increase" },
      { value: "57", label: "New keywords ranked in Google" },
      { value: "43", label: "Keywords ranked on page 1 of Google" },
    ],
    challenge: [
      "Dental market is extremely competitive for local search",
      "Low organic keyword rankings — barely appearing in local results",
      "Website not structured for search engine crawlability",
      "Patients finding competitors instead",
    ],
    solution: [
      "Full technical SEO audit and website restructuring",
      "Keyword strategy covering treatments, locations, and patient intent",
      "Content expansion targeting dental procedure queries",
      "Google Business Profile optimization for local map pack",
    ],
    quote: { text: "43 keywords on page 1 means 43 more ways patients can find us. The results have fundamentally changed how we get new patients.", attribution: "Alborzismiles Dental" },
    image: "/case-studies/alborzismiles.webp",
  },
  {
    slug: "juicedeals",
    order: 13,
    client: "Juicedeals.com",
    domain: "juicedeals.com",
    headline: "4,545% Organic Traffic Growth.",
    intro: "Juicedeals.com is a wholesale fruit and specialty juice supplier. Starting from near-zero organic presence, Exchange Four delivered exceptional search visibility.",
    industry: "Wholesale / Food",
    service: "Google Ads + SEO",
    keyResult: { value: "+4,545%", label: "Organic search traffic increase" },
    metrics: [
      { value: "+4,545%", label: "Organic search traffic increase" },
      { value: "247", label: "Total clicks from organic search" },
      { value: "4.54K", label: "Total search impressions" },
      { value: "5.4%", label: "Average click- through rate" },
    ],
    challenge: [
      "Virtually zero organic search presence when campaign started",
      "Wholesale food market keyword competition from large retailers",
      "Limited budget requiring maximum ROI efficiency",
      "No existing content strategy or SEO foundation",
    ],
    solution: [
      "Built SEO foundation from scratch: site architecture, technical setup",
      "Content strategy targeting niche wholesale food buyer intent",
      "Google Shopping campaigns for product category keywords",
      "Local and long-tail keyword strategy to capture early traction",
    ],
    quote: { text: "From almost nothing to 4,545% growth in organic traffic. Exchange Four built our entire digital presence from the ground up.", attribution: "Juicedeals.com" },
    image: "/case-studies/juicedeals.webp",
  },
  {
    slug: "drjspages",
    order: 14,
    client: "drjspages.com",
    domain: "drjspages.com",
    headline: "7,000% Traffic Growth. 6,055 New Subscribers in 6 Months.",
    intro: "Dr. J is a diabetes doctor and natural wellness expert selling books, programs, and supplements. Exchange Four ran a full-service marketing engagement including funnels, ads, SEO, and YouTube.",
    industry: "Healthcare / Wellness",
    service: "Sales Funnels + Full-Service Marketing",
    keyResult: { value: "7,000%", label: "Organic traffic to website" },
    metrics: [
      { value: "7,000%", label: "Organic traffic to website" },
      { value: "6,055", label: "New email subscribers in 6 months" },
      { value: "500+", label: "Product sales from zero in 6 months" },
      { value: "2M+", label: "YouTube views generated organically" },
    ],
    challenge: [
      "Low organic traffic to website and YouTube channel",
      "No automated sales funnel for converting readers to buyers",
      "Zero structured paid advertising strategy",
      "Needed to scale from 0 product sales to sustainable revenue",
    ],
    solution: [
      "Full-funnel architecture: free content → email list → paid offers",
      "YouTube channel content strategy driving 2M+ organic views",
      "Facebook ad campaigns targeting diabetes and wellness audiences",
      "SEO content strategy publishing high-value medical content weekly",
    ],
    quote: { text: "Exchange Four built a complete digital business around my expertise. The systems they created still generate leads and sales every single day.", attribution: "Dr. J, drjspages.com" },
    image: "/case-studies/drjspages.webp",
  },
  {
    slug: "eco-pro-plumbing",
    order: 15,
    client: "Eco-Pro Plumbing",
    domain: "ecoproplumbing.ca",
    headline: "248% More New Users. Dominating Local Search.",
    intro: "Eco-Pro Plumbing & Drains is a residential and commercial plumbing company in Ontario, Canada. Exchange Four ran a local SEO campaign to dominate their service area.",
    industry: "Plumbing / Home Services",
    service: "SEO",
    keyResult: { value: "+248%", label: "New users from organic search" },
    metrics: [
      { value: "+248%", label: "New users from organic search" },
      { value: "+206%", label: "New sessions generated" },
      { value: "90.8%", label: "New visitors share (vs 89.2%)" },
      { value: "Top 3", label: "Local map pack for key plumbing terms" },
    ],
    challenge: [
      "Low visibility in competitive local plumbing search market",
      "Plumbing is emergency-driven — top rankings are critical for calls",
      "Website not optimized for local search intent",
      "Competitors outranking on key service + location keywords",
    ],
    solution: [
      "Full local SEO strategy: Google Business Profile + service pages",
      "Structured service area content for each city and municipality served",
      "Technical SEO: page speed, mobile optimization, schema markup",
      "Review generation strategy to build local trust signals",
    ],
    quote: { text: "More calls, more bookings, more revenue — all from SEO. Exchange Four turned our website into our best salesperson.", attribution: "Eco-Pro Plumbing, Ontario" },
    image: "/case-studies/eco-pro-plumbing.webp",
  },
  {
    slug: "winebeercoolerdirect",
    order: 16,
    client: "WineBeerCoolerDirect",
    domain: "winebeercoolerdirect.com",
    // no DNS record as of 2026-09-07.
    domainInactive: true,
    headline: "222% Revenue Growth. Rebuilt From $0 in One Month.",
    intro: "WineBeerCoolerDirect sells premium wine and beer refrigerators online via Shopify. Sales had completely stalled. Exchange Four diagnosed the root cause and rebuilt everything.",
    industry: "Ecommerce / Appliances",
    service: "Google Ads",
    keyResult: { value: "+222%", label: "Online store revenue in first month" },
    metrics: [
      { value: "+222%", label: "Online store revenue in first month" },
      { value: "+69%", label: "Conversion rate improvement" },
      { value: "+88%", label: "Order volume increase" },
      { value: "$16.4K", label: "Revenue recovered in month one" },
    ],
    challenge: [
      "Shopify store sales crashed from $70K/month to $0 over 1 year",
      "Incorrect pricing data being sent to Google Shopping campaigns",
      "Wrong products being advertised in Google Merchant Center",
      "Google Ads campaigns running unchecked with structural bugs",
    ],
    solution: [
      "In-depth analysis discovered pricing errors + Merchant Center misconfiguration",
      "Fixed Google Merchant Center product feed — correct products and prices",
      "Rebuilt Google Ads campaigns with correct conversion tracking",
      "Website conversion optimization: improved UX and purchase flow",
    ],
    quote: { text: "Our sales had died completely. Exchange Four diagnosed the problem, fixed it, and generated $16,000 in our first month back. Remarkable.", attribution: "WineBeerCoolerDirect" },
    image: "/case-studies/winebeercoolerdirect.webp",
  },
  {
    slug: "reliable-translations",
    order: 17,
    client: "Reliable Translations",
    domain: "reliabletranslations.com",
    headline: "672 Qualified B2B Leads. 6 Figures in Closed Revenue.",
    intro: "Reliable Translations is a professional B2B translation and localization firm. Exchange Four ran Google Ads and an organic SEO strategy to drive qualified enterprise leads.",
    industry: "B2B Professional Services",
    service: "Google Ads + SEO",
    keyResult: { value: "672", label: "Qualified B2B leads from Google Ads" },
    metrics: [
      { value: "672", label: "Qualified B2B leads from Google Ads" },
      { value: "6-Figure", label: "Revenue closed from lead pipeline" },
      { value: "16,000", label: "New organic users from SEO in 6 months" },
      { value: "226%", label: "New users growth via organic search" },
    ],
    challenge: [
      "Low volume of qualified B2B leads from digital channels",
      "Generic organic search traffic — not converting to enterprise clients",
      "Google Ads not structured for B2B high-intent buyer journey",
      "Limited brand recognition in competitive language services market",
    ],
    solution: [
      "B2B intent keyword strategy: targeting \"enterprise translation services\" tier",
      "Google Ads campaigns structured around buyer journey stages",
      "SEO expansion: 16,000 new organic users in 6 months",
      "Landing pages optimized for enterprise decision-maker conversion",
    ],
    quote: { text: "Exchange Four generated more qualified B2B leads in 6 months than we had in the previous 2 years. The ROI on this engagement is extraordinary.", attribution: "Reliable Translations" },
    image: "/case-studies/reliable-translations.webp",
  },
  {
    slug: "iskcon-desire-tree",
    order: 18,
    client: "ISKCON Desire Tree",
    domain: null,
    headline: "110M+ Views. 531K Subscribers Built From Zero.",
    intro: "A spiritual content channel grown and managed end to end, from zero to over half a million subscribers and 470 million minutes of watch time.",
    industry: "Religious / Spiritual",
    service: "YouTube Channel Management",
    keyResult: { value: "110M+", label: "Total lifetime views" },
    metrics: [
      { value: "531,514", label: "Channel subscribers grown and managed" },
      { value: "110,006,065", label: "Total lifetime views delivered" },
      { value: "470,537,401", label: "Minutes of watch time accumulated" },
      { value: "$55,869.73", label: "Estimated revenue generated for client" },
    ],
    challenge: [],
    solution: [],
    quote: null,
    image: null,
    extras: [
      {
        title: "Traffic breakdown",
        items: [
          "Suggested Videos — 43% · 47.2M views",
          "Browse Features — 17% · 18.8M views",
          "YouTube Search — 15% · 19.0M views",
          "Other Features — 9.5% · 8.0M views",
          "External — 5.6% · 6.7M views",
          "Playlists — 3.7% · 2.8M views",
        ],
      },
    ],
  },
  {
    slug: "shayan-italia",
    order: 19,
    client: "Shayan Italia",
    domain: null,
    headline: "100M Views in 30 Days.",
    intro: "An Indian National Anthem piano rendition seeded across Exchange Four's 50M+ user network and amplified via YouTube advertising targeting patriotic and classical music audiences.",
    industry: "Music / Artist",
    service: "Viral Promotion & PR",
    keyResult: { value: "100M+", label: "Views in 30 days" },
    metrics: [
      { value: "101M+", label: "Total video views" },
      { value: "208M", label: "Total watch time (minutes)" },
      { value: "128,323", label: "Likes received" },
      { value: "17,339", label: "Shares across platforms" },
    ],
    challenge: [],
    solution: [],
    quote: null,
    image: null,
    extras: [
      {
        title: "Media coverage",
        items: [
          "Times of India — “Secunderabad boy wins internet”",
          "The Hindu — “Jana Gana Mana rhythmic rendition”",
          "The Statesman — “Shayan Italia smashes national anthem records”",
          "Deccan Chronicle — “Ode to the Motherland”",
          "Outlook India — “This rendition becomes viral sensation”",
          "Mumbai Live — “Indian National Anthem trending on social”",
        ],
      },
    ],
  },
  {
    slug: "eagle-music",
    order: 20,
    client: "Eagle Music",
    domain: null,
    headline: "31.6M Views. 147K Subscribers in Under 14 Months.",
    intro: "Grew Eagle Music from channel launch to 147K subscribers in under 14 months, generating $3,683 in channel revenue.",
    industry: "Music / Entertainment",
    service: "YouTube Channel Growth",
    keyResult: { value: "31.6M", label: "Views in campaign period" },
    metrics: [
      { value: "31.6M", label: "Views in campaign period" },
      { value: "147K", label: "Subscribers in under 14 months" },
      { value: "$3,683", label: "Channel revenue generated" },
    ],
    challenge: [],
    solution: [],
    quote: null,
    image: null,
  },
  {
    slug: "banggtown",
    order: 21,
    client: "BANGGTOWN",
    domain: null,
    headline: "12.5M Views on a Single Music Video.",
    intro: "One music video reached 12.5M views and 191K shares, with India, Pakistan and Vietnam as top geographies.",
    industry: "Music / Entertainment",
    service: "Viral Promotion",
    keyResult: { value: "12.5M", label: "Views on one video" },
    metrics: [
      { value: "12.5M", label: "Views on one video" },
      { value: "191K", label: "Shares" },
      { value: "84K", label: "New subscribers" },
    ],
    challenge: [],
    solution: [],
    quote: null,
    image: null,
  },
  {
    slug: "livpure",
    order: 22,
    client: "Livpure",
    domain: null,
    headline: "225K+ Views for #CuttingPaani.",
    intro: "The #CuttingPaani brand campaign delivered over 225,000 views, supported by full video SEO and a social seeding strategy.",
    industry: "Consumer Appliances",
    service: "Brand Promotion",
    keyResult: { value: "225K+", label: "Views on brand video" },
    metrics: [
      { value: "225K+", label: "Views on brand video" },
    ],
    challenge: [],
    solution: [],
    quote: null,
    image: null,
  },
  {
    slug: "punjabi-music-trending",
    order: 23,
    client: "Punjabi Music Campaigns",
    domain: null,
    headline: "#1 on YouTube India Trending.",
    intro: "Multiple client tracks placed in YouTube India's Trending Top 5, with consistent trending placement across the Punjabi music genre.",
    industry: "Music / Entertainment",
    service: "Trending & Promotion",
    keyResult: { value: "#1", label: "On YouTube India trending" },
    metrics: [
      { value: "#1", label: "On YouTube India trending" },
    ],
    challenge: [],
    solution: [],
    quote: null,
    image: null,
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

/** Every distinct industry, in first-appearance order — used by the index marquee. */
export const INDUSTRIES: string[] = [
  ...new Set(CASE_STUDIES.map((c) => c.industry)),
];
