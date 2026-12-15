import { z } from "zod";

/** Mirrors the report service's IntakeRequest (app/intake.py). The service checks again. */
export const US_STATES = [
  ["AL", "Alabama"], ["AK", "Alaska"], ["AZ", "Arizona"], ["AR", "Arkansas"], ["CA", "California"],
  ["CO", "Colorado"], ["CT", "Connecticut"], ["DE", "Delaware"], ["DC", "District of Columbia"],
  ["FL", "Florida"], ["GA", "Georgia"], ["HI", "Hawaii"], ["ID", "Idaho"], ["IL", "Illinois"],
  ["IN", "Indiana"], ["IA", "Iowa"], ["KS", "Kansas"], ["KY", "Kentucky"], ["LA", "Louisiana"],
  ["ME", "Maine"], ["MD", "Maryland"], ["MA", "Massachusetts"], ["MI", "Michigan"], ["MN", "Minnesota"],
  ["MS", "Mississippi"], ["MO", "Missouri"], ["MT", "Montana"], ["NE", "Nebraska"], ["NV", "Nevada"],
  ["NH", "New Hampshire"], ["NJ", "New Jersey"], ["NM", "New Mexico"], ["NY", "New York"],
  ["NC", "North Carolina"], ["ND", "North Dakota"], ["OH", "Ohio"], ["OK", "Oklahoma"], ["OR", "Oregon"],
  ["PA", "Pennsylvania"], ["RI", "Rhode Island"], ["SC", "South Carolina"], ["SD", "South Dakota"],
  ["TN", "Tennessee"], ["TX", "Texas"], ["UT", "Utah"], ["VT", "Vermont"], ["VA", "Virginia"],
  ["WA", "Washington"], ["WV", "West Virginia"], ["WI", "Wisconsin"], ["WY", "Wyoming"],
] as const;

const STATE_CODES = [...US_STATES.map(([code]) => code), "outside_us"] as const;
const REQUIRED = "This field is required.";
const SITE_MSG = "Enter a website address, like yourbusiness.com.";

/** "https://host/" for a plain public domain the visitor typed, or null. Mirrors the service's check. */
export function siteOrigin(v: string): string | null {
  const raw = v.trim();
  if (!raw || raw.includes("@") || raw.includes("\\")) return null;
  try {
    const u = new URL(raw.includes("//") ? raw : `https://${raw}`);
    if (!["http:", "https:"].includes(u.protocol) || !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(u.hostname)) return null;
    return `${u.protocol}//${u.hostname.toLowerCase()}/`;
  } catch {
    return null;
  }
}
const optionalText = (max: number) => z.string().trim().max(max).optional().or(z.literal(""));

/** What the visitor fills in. */
export const seoAuditFormSchema = z
  .object({
    website: z.string().trim().min(1, REQUIRED).max(300).refine((v) => siteOrigin(v) !== null, SITE_MSG),
    business_name: z.string().trim().min(1, REQUIRED).max(120),
    offer: z.string().trim().min(1, REQUIRED).max(300),
    customer: z.string().trim().min(1, REQUIRED).max(300),
    market: z.enum(["local", "online", "both"], { error: "Pick one." }),
    city: optionalText(120),
    state: z.enum(STATE_CODES).optional().or(z.literal("")),
    email: z.string().trim().min(1, REQUIRED).email("Please enter a valid email.").max(256),
    keywords: optionalText(500),
    competitors: z
      .array(z.string().trim().max(300).refine((v) => v === "" || siteOrigin(v) !== null, SITE_MSG))
      .max(3)
      .optional(),
    known_issues: optionalText(500),
    // Honeypot: hidden from people. Anything in it means a bot; the API route answers "queued" and drops it.
    company_site: z.string().max(500).optional(),
  })
  .superRefine((d, ctx) => {
    if (d.market === "local" || d.market === "both") {
      if (!d.city) ctx.addIssue({ code: "custom", path: ["city"], message: REQUIRED });
      if (!d.state) ctx.addIssue({ code: "custom", path: ["state"], message: REQUIRED });
    }
  });

/** What the browser posts to /api/seo-audit. */
export const seoAuditSchema = seoAuditFormSchema.and(
  z.object({
    started_at: z.number().int().positive(),
    turnstile_token: z.string().max(2048).optional(),
  }),
);

export type SeoAuditForm = z.infer<typeof seoAuditFormSchema>;
export type SeoAuditRequest = z.infer<typeof seoAuditSchema>;
export type SeoAuditStatus = "queued" | "non_us" | "duplicate" | "rate_limited" | "error" | "invalid";
