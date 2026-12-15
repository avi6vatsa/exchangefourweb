export const SERVICES = [
  {
    number: "01",
    title: "Fractional CMO & Marketing Leadership",
    description:
      "Senior marketing leadership that shapes strategy, aligns teams, and drives growth — without the overhead of a full-time hire.",
  },
  {
    number: "02",
    title: "Brand & Messaging Development",
    description:
      "Develop a distinctive brand and messaging framework that sharpens your market position, unifies your voice, and turns attention into revenue.",
  },
  {
    number: "03",
    title: "Content & Campaign Strategy",
    description:
      "Transform insight and creativity into on-brand, revenue-focused content campaigns that build audiences and accelerate pipeline growth.",
  },
  {
    number: "04",
    title: "Paid Media & Growth Strategy",
    description:
      "Convert media spend into compounding growth by aligning targeting, creative, and analytics to deliver consistent, trackable results.",
  },
  {
    number: "05",
    title: "Revenue Ops & Marketing Systems",
    description:
      "Connect your platforms, processes, and data into a unified revenue engine that drives efficiency, visibility, and scalable performance.",
  },
  {
    number: "06",
    title: "Design & Creative Execution",
    description:
      "Produce high-impact creative work that translates strategy into compelling brand experiences across every channel and format.",
  },
  {
    number: "07",
    title: "Product Marketing & Go-to-Market Strategy",
    description:
      "Align product positioning, messaging, and market activation to drive adoption, enable your sales team, and generate measurable traction.",
  },
  {
    number: "08",
    title: "Strategic Partner Network",
    description:
      "Deploy specialized expertise on demand, with every partner aligned to your overarching strategy and tied to measurable business outcomes.",
  },
];

// Order + angle ranges match the live site's mouse-driven rotating diagram
// (each service occupies a ~45° slice; angles in degrees, 0=right, clockwise).
export const SERVICES_DIAGRAM = [
  {
    key: "service_1",
    angles: [217, 266] as const,
    title: "Strategic Partner Network",
    description:
      "Deploy specialized expertise on demand, with every partner aligned to your overarching strategy and tied to measurable business outcomes.",
  },
  {
    key: "service_2",
    angles: [266, 311] as const,
    title: "Fractional CMO & Marketing Leadership",
    description:
      "Senior marketing leadership that shapes strategy, aligns teams, and drives growth — without the overhead of a full-time hire.",
  },
  {
    key: "service_3",
    angles: [311, 356] as const,
    title: "Brand & Messaging Development",
    description:
      "Develop a distinctive brand and messaging framework that sharpens your market position, unifies your voice, and turns attention into revenue.",
  },
  {
    key: "service_4",
    angles: [356, 41] as const,
    title: "Content & Campaign Strategy",
    description:
      "Transform insight and creativity into on-brand, revenue-focused content campaigns that build audiences and accelerate pipeline growth.",
  },
  {
    key: "service_5",
    angles: [37, 82] as const,
    title: "Paid Media & Growth Strategy",
    description:
      "Convert media spend into compounding growth by aligning targeting, creative, and analytics to deliver consistent, trackable results.",
  },
  {
    key: "service_6",
    angles: [82, 127] as const,
    title: "Revenue Ops & Marketing Systems",
    description:
      "Connect your platforms, processes, and data into a unified revenue engine that drives efficiency, visibility, and scalable performance.",
  },
  {
    key: "service_7",
    angles: [127, 172] as const,
    title: "Design & Creative Execution",
    description:
      "Produce high-impact creative work that translates strategy into compelling brand experiences across every channel and format.",
  },
  {
    key: "service_8",
    angles: [172, 217] as const,
    title: "Product Marketing & Go-to-Market Strategy",
    description:
      "Align product positioning, messaging, and market activation to drive adoption, enable your sales team, and generate measurable traction.",
  },
];

export const INDUSTRIES = [
  {
    title: "Healthcare & Wellness",
  },
  {
    title: "AI & Technology",
  },
  {
    title: "Professional Services",
  },
];

export const TESTIMONIALS_HOME = [
  {
    quote:
      "Working with Exchange Four has been a turning point in our revenue trajectory.",
    name: "Nishant Bijani",
    title: "Co-Founder and CTO",
    company: "Dialora.ai",
  },
  {
    quote:
      "Exchange Four knows exactly how to connect marketing execution to real business outcomes.",
    name: "Riggs Eckleberry",
    title: "Chairman",
    company: "Origin Clear",
  },
  {
    quote:
      "Responsive, proactive, and always thinking three steps ahead of the problem.",
    name: "Nicolas Roux",
    title: "Co-Founder",
    company: "Skynz.ai",
  },
];

export const TESTIMONIALS_SERVICES = [
  {
    quote:
      "Partnering with Exchange Four has been a defining moment in our growth. Their team functions as a genuine extension of ours — strategic, responsive, and capable of executing across every channel. The impact on both clarity and results has been real.",
    name: "Sarah Mitchell",
    title: "Director of Marketing",
    company: "Meridian Partners",
  },
  {
    quote:
      "Exchange Four is thoughtful, proactive, and consistently ahead of the curve — which gives me full confidence in everything we put into market together.",
    name: "James Calloway",
    title: "VP Enterprise Accounts",
    company: "Corova",
  },
  {
    quote:
      "Exchange Four knows exactly how to connect creative thinking to commercial outcomes.",
    name: "Dana Reeves",
    title: "VP Enterprise Sales",
    company: "Foundry Group",
  },
];

export const VALUE_PROPS = [
  {
    number: "01",
    title: "Strategic Architecture",
    description: "Moving beyond task execution to high-level commercial vision.",
  },
  {
    number: "02",
    title: "Creative Execution",
    description:
      "Closing the gap between data-driven insight and standout creative work.",
  },
  {
    number: "03",
    title: "Future-Proofing",
    description:
      "Embedding AI-powered solutions and automation infrastructure into everything we build.",
  },
];

/**
 * `image` is a path under /public, e.g. "/team/devin-angus.jpg". Leave it out
 * and the card renders an initials monogram instead of an empty box.
 *
 * The previous site's photos are not reusable: its markup pointed at Webflow
 * template placeholders (Sidney-Lindner, Patty-Essenburg, Sean) — stock images
 * of unrelated people, never actual photos of this team. They are also gone:
 * the Webflow CDN returns 403 for an unpublished site and there are no Wayback
 * snapshots. Real photos have to come from the client.
 */
export type TeamMember = { name: string; title: string; image?: string };

export const TEAM: TeamMember[] = [
  { name: "Devin Angus", title: "Co-Founder & CEO" },
  { name: "Avi Vatsa", title: "Co-Founder & Chief Strategist" },
  { name: "Ryan Bester", title: "Key Accounts Manager" },
];

/** "Devin Angus" -> "DA". Used when no photo is supplied. */
export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "We listen",
    description:
      "We don't start with a pitch; we start with a seat at your table. Before we solve, we study — absorbing your goals, your friction points, and your why. By the time we speak, we aren't just offering advice; we're reflecting your vision back to you with a sharper lens.",
  },
  {
    number: "02",
    title: "We collaborate",
    description:
      "We operate as an extension of your team, blending our expertise with your institutional knowledge. It's a shared brain trust where fresh thinking meets deep experience, ensuring the best ideas always rise to the top.",
  },
  {
    number: "03",
    title: "We roll up our sleeves",
    description:
      "We aren't just high-level thinkers; we're builders. From the heavy lift of infrastructure and automation to the fine detail of a single asset, we go deep. We do the hard, unglamorous work required to turn a strong idea into a functioning reality.",
  },
  {
    number: "04",
    title: "We set you up to scale",
    description:
      "Quick wins matter, but sustained growth is the goal. We step back to build a roadmap that outlasts the next platform shift. We don't just launch campaigns; we build a self-sustaining growth engine that compounds in value over time.",
  },
];

export const DIRECTION_TIMELINE = [
  {
    label: "The beginning",
    description:
      "We started Exchange Four to solve a problem we understood firsthand: growing companies that needed a true marketing partner — not just another vendor executing tasks.",
  },
  {
    label: "Today",
    description:
      "Today, we embed directly into client teams — connecting strategy, execution, and accountability to deliver marketing that moves the revenue needle.",
  },
  {
    label: "Our future",
    description:
      "We don't just keep pace with what's coming. We stay ahead of it. We use AI to accelerate output and sharpen results, keeping your brand one step ahead of the market at all times.",
  },
];
