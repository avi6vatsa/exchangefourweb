/**
 * Data for the homepage circle graphic.
 *
 * The 16 spokes are authored in the reference's exact DOM order — the order is
 * load-bearing twice over: circle.css rotates them by :nth-child, and the brand
 * carousel's line-intersection solver looks boxes up by `connectBox`, which is
 * an index into this array.
 */

export type Spoke = {
  /** Extra classes on .slice-line-divider. `main` lines are the ones revealed first. */
  lineClass?: string;
  /** Index of the carousel box tethered to this spoke, if any. */
  connectBox?: number;
  /** Numbered service copy. Only the first eight spokes carry content. */
  content?: { group: string; number: string; title: string; body: string };
};

export const SPOKES: Spoke[] = [
  {
    lineClass: "main",
    content: {
      number: "01",
      group: "Attract",
      title: "Research & positioning",
      body: "Use surveys, interviews and competitor research to define your audience, offer and brand voice.",
    },
  },
  {
    connectBox: 3,
    content: {
      number: "02",
      group: "Attract",
      title: "Search visibility",
      body: "Connect local listings, service pages and search content to tracked calls and enquiries.",
    },
  },
  {
    lineClass: "main-2 main",
    connectBox: 4,
    content: {
      number: "03",
      group: "Attract",
      title: "Paid acquisition",
      body: "Test audiences and creative on Meta, Google, TikTok or ChatGPT. Compare qualified sales by source.",
    },
  },
  {
    connectBox: 5,
    content: {
      number: "04",
      group: "Engage",
      title: "Creative production",
      body: "We script, edit, caption and adapt a product demo for ads, email and organic posts.",
    },
  },
  {
    lineClass: "main",
    content: {
      number: "05",
      group: "Engage",
      title: "AI conversations",
      body: "AI answers calls and DMs, explains your offer and passes complex questions to your team.",
    },
  },
  {
    content: {
      number: "06",
      group: "Convert",
      title: "Sites & funnels",
      body: "Your AI sales agent recommends a product, books a visit or sends a checkout link.",
    },
  },
  {
    lineClass: "main-2 main",
    content: {
      number: "07",
      group: "Convert",
      title: "Custom workflows",
      body: "Connect your inbox, CRM and project tools. Turn a signed contract into a kickoff checklist.",
    },
  },
  {
    content: {
      number: "08",
      group: "Convert",
      title: "Retention & reporting",
      body: "Time reminders around past purchases and measure paid orders, renewals and referrals.",
    },
  },
  { lineClass: "main" },
  {},
  { lineClass: "main-2 main" },
  { connectBox: 0 },
  { lineClass: "main", connectBox: 1 },
  { connectBox: 2 },
  { lineClass: "main-2 main" },
  {},
];
