import { createHash } from "node:crypto";
import type { Attribution } from "@/lib/attribution";

/**
 * GoHighLevel lead capture (API v2 / LeadConnector).
 *
 * Server-only. The token is a Private Integration token with contacts and
 * opportunities write access — it must never reach the browser, which is why
 * none of these variables carry the NEXT_PUBLIC_ prefix.
 *
 * Each enquiry needs a contact, a note with the message, and an open opportunity
 * (the card in the New Enquiry stage for new leads). Contact alone
 * would leave website leads sitting in a list of thousands with nothing marking
 * them as work to be done.
 */

const API_BASE = "https://services.leadconnectorhq.com";
const API_VERSION = "2021-07-28";

/** Field ids as created in this location. Values are written by id, not name. */
const CUSTOM_FIELD_IDS = {
  utmSource: "rVGsLq89XgFN4kHTohrL",
  utmMedium: "9HI8hXpZ1UutBSBVxw8W",
  utmCampaign: "rfzUucQzUxZFX7tM7nNC",
  landingPage: "yy6zrYxRyVvxrF74KssL",
  referrer: "HdL9j32A9wSdudlHVQIG",
} as const;

export type Enquiry = {
  name: string;
  email: string;
  message: string;
  phone?: string;
  audit?: { title: "Website Audit" | "SEO & AI Search Audit"; tag: "website-audit" | "seo-audit"; website: string };
  attribution: Attribution | null;
};

type Config = {
  token: string;
  locationId: string;
  pipelineId: string;
  stageId: string;
};

/** Absent config means "GHL not wired up here" — not an error. */
export function getGhlConfig(): Config | null {
  const token = process.env.GHL_API_KEY;
  const locationId = process.env.GHL_LOCATION_ID;
  const pipelineId = process.env.GHL_PIPELINE_ID;
  const stageId = process.env.GHL_STAGE_ID;

  if (!token || !locationId || !pipelineId || !stageId) return null;
  return { token, locationId, pipelineId, stageId };
}

async function call<T>(
  config: Config,
  path: string,
  init: { method: string; body?: unknown },
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: init.method,
    headers: {
      Authorization: `Bearer ${config.token}`,
      Version: API_VERSION,
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
    // A slow CRM must not hold a visitor's form open indefinitely.
    signal: AbortSignal.timeout(10_000),
  });

  if (!res.ok) {
    // CRM errors and request paths can contain contact information.
    throw new Error(`GHL ${init.method} failed (${res.status})`);
  }
  return (await res.json()) as T;
}

/** GHL stores names split. Everything after the first space is the surname. */
function splitName(full: string): { firstName: string; lastName: string } {
  const parts = full.trim().split(/\s+/);
  return { firstName: parts[0] ?? full, lastName: parts.slice(1).join(" ") };
}

function customFields(attribution: Attribution | null) {
  if (!attribution) return [];
  const pairs: Array<[string, string | undefined]> = [
    [CUSTOM_FIELD_IDS.utmSource, attribution.utmSource],
    [CUSTOM_FIELD_IDS.utmMedium, attribution.utmMedium],
    [CUSTOM_FIELD_IDS.utmCampaign, attribution.utmCampaign],
    [CUSTOM_FIELD_IDS.landingPage, attribution.landingPage],
    [CUSTOM_FIELD_IDS.referrer, attribution.referrer],
  ];
  return pairs
    .filter((pair): pair is [string, string] => Boolean(pair[1]))
    .map(([id, value]) => ({ id, value }));
}

/** Human-readable source line, so the contact reads correctly at a glance. */
function sourceLabel(attribution: Attribution | null): string {
  if (!attribution) return "Website form";
  const { utmSource, utmMedium, referrer } = attribution;
  if (utmSource)
    return `Website form · ${utmSource}${utmMedium ? `/${utmMedium}` : ""}`;
  if (referrer) {
    try {
      return `Website form · ${new URL(referrer).host}`;
    } catch {
      return "Website form";
    }
  }
  return "Website form · direct";
}

// Match by email alone. A callback number may belong to someone else in the CRM.
type Contact = {
  id: string;
  firstName?: string;
  lastName?: string;
  website?: string;
};
async function contactByEmail(config: Config, email: string) {
  const result = await call<{ contact?: Contact; new?: boolean }>(
    config,
    "/contacts/upsert",
    {
      method: "POST",
      body: { locationId: config.locationId, email },
    },
  );
  if (!result.contact?.id) throw Error("Contact unavailable");
  return { config, record: result.contact, created: result.new };
}

/**
 * Contacts we created a card for moments ago.
 *
 * GHL's opportunity search is eventually consistent: a card created two seconds
 * earlier is not findable yet, which was measured — a double submit produced two
 * cards 2.3s apart even though the search query itself was correct. Since a
 * double-click is the likeliest way anyone submits twice, the search alone
 * guards the wrong end of the problem. This covers the gap until the index
 * catches up; the search covers everything older.
 *
 * In-process, so it resets on redeploy and is per-instance — the same limitation
 * as the route's rate limiter, and acceptable for the same reason: worst case we
 * fall back to the search, which is correct once the index settles.
 */
const recentlyCarded = new Map<string, number>();
const RECENT_WINDOW_MS = 10 * 60 * 1000;

function seenRecently(contactId: string): boolean {
  const now = Date.now();
  for (const [id, at] of recentlyCarded) {
    if (now - at >= RECENT_WINDOW_MS) recentlyCarded.delete(id);
  }
  return recentlyCarded.has(contactId);
}

/**
 * Whether this person already has a live card on this board.
 *
 * Without this, someone who fills the form twice gets two cards and two people
 * chasing them. If lookup fails, keep the saved note and let a retry finish routing.
 */
async function hasOpenOpportunity(
  config: Config,
  contactId: string,
): Promise<boolean> {
  const query =
    `?location_id=${encodeURIComponent(config.locationId)}` +
    `&contact_id=${encodeURIComponent(contactId)}` +
    `&pipeline_id=${encodeURIComponent(config.pipelineId)}&status=open&limit=1`;

  const result = await call<{ opportunities?: unknown[] }>(
    config,
    `/opportunities/search${query}`,
    { method: "GET" },
  );
  if (!Array.isArray(result.opportunities))
    throw Error("Pipeline lookup unavailable");
  return result.opportunities.length > 0;
}

async function createOpportunity(
  config: Config,
  contactId: string,
  name: string,
): Promise<void> {
  const result = await call<{ opportunity?: { id: string } }>(
    config,
    "/opportunities/",
    {
      method: "POST",
      body: {
        pipelineId: config.pipelineId,
        pipelineStageId: config.stageId,
        locationId: config.locationId,
        contactId,
        name: `Website enquiry — ${name}`,
        status: "open",
      },
    },
  );
  if (!result.opportunity?.id) throw Error("Missing opportunity confirmation");
}

/** The enquiry text itself goes on a note; it is prose, not a field value. */
async function addNote(config: Config, contactId: string, body: string) {
  return call<{ note?: { id?: string } }>(
    config,
    `/contacts/${contactId}/notes`,
    { method: "POST", body: { body } },
  );
}

function noteBody(enquiry: Enquiry): string {
  const a = enquiry.attribution;
  const lines = [
    enquiry.audit?.title ?? `Website enquiry from ${enquiry.name}`,
    ...(enquiry.phone ? [`Callback requested: ${enquiry.phone}`] : []),
    "",
    enquiry.message,
    "",
    `Source: ${sourceLabel(a)}`,
  ];
  if (a?.utmCampaign) lines.push(`Campaign: ${a.utmCampaign}`);
  if (a?.landingPage) lines.push(`Landed on: ${a.landingPage}`);
  if (a?.referrer) lines.push(`Referrer: ${a.referrer}`);
  if (a?.capturedAt) lines.push(`First seen: ${a.capturedAt}`);
  return lines.join("\n");
}

export type CaptureResult = { contactId: string; opportunityCreated: boolean };

// Keep only short-lived hashes and timestamps. Retrying a partial write (e.g.
// pipeline temporarily offline) should not append the same note a second time.
const savedNotes = new Map<string, number>();
const contactWrites = new Map<string, Promise<CaptureResult>>();

export async function captureEnquiry(
  config: Config,
  enquiry: Enquiry,
): Promise<CaptureResult> {
  const key = createHash("sha256")
    .update(config.locationId + ":" + enquiry.email.toLowerCase())
    .digest("hex");
  const previous = contactWrites.get(key);
  const write = async () => {
    if (previous) await previous.catch(() => undefined);
    const { record, created } = await contactByEmail(config, enquiry.email);
    const contactId = record.id;
    const hash = createHash("sha256")
      .update(
        JSON.stringify([
          contactId,
          enquiry.name,
          enquiry.phone,
          enquiry.message,
          enquiry.attribution,
        ]),
      )
      .digest("hex");
    for (const [key, expires] of savedNotes)
      if (expires <= Date.now()) savedNotes.delete(key);
    if (!savedNotes.has(hash)) {
      const result = await addNote(config, contactId, noteBody(enquiry));
      if (!result.note?.id) throw Error("Missing enquiry note confirmation");
      savedNotes.set(hash, Date.now() + RECENT_WINDOW_MS);
    }

    // Existing contacts keep their name, source, phone and first-touch data.
    // Store a submitted callback number on the note, never as SMS consent.
    const fields = {
      ...(enquiry.name && !record.firstName && !record.lastName ? splitName(enquiry.name) : {}),
      ...(enquiry.audit?.website && !record.website ? { website: enquiry.audit.website } : {}),
      ...(created === true
        ? {
            source: enquiry.audit?.title ?? sourceLabel(enquiry.attribution),
            customFields: customFields(enquiry.attribution),
          }
        : {}),
    };
    if (Object.keys(fields).length) {
      const profile = await call<{ success?: boolean }>(
        config,
        `/contacts/${contactId}`,
        { method: "PUT", body: fields },
      );
      if (profile.success === false) throw Error("Profile update rejected");
    }

    const repeat =
      seenRecently(contactId) || (await hasOpenOpportunity(config, contactId));
    if (!repeat) {
      await createOpportunity(config, contactId, enquiry.name || enquiry.audit?.website || enquiry.email);
      recentlyCarded.set(contactId, Date.now());
    }

    // Tag after saving the enquiry so workflows have the details when triggered.
    const tags = enquiry.audit ? ["website-lead", enquiry.audit.tag] : ["website-lead"];
    const tagged = await call<{ success?: boolean; tags?: string[] }>(
      config,
      `/contacts/${contactId}/tags`,
      {
        method: "POST",
        body: { tags },
      },
    );
    if (
      tagged.success === false ||
      !(tagged.success || tags.every((tag) => tagged.tags?.includes(tag)))
    ) {
      throw Error("Website tag not confirmed");
    }
    return { contactId, opportunityCreated: !repeat };
  };
  const pending = write();
  contactWrites.set(key, pending);
  try {
    return await pending;
  } finally {
    if (contactWrites.get(key) === pending) contactWrites.delete(key);
  }
}

async function growthContact(email: string) {
  const config = getGhlConfig();
  if (!config) throw Error("CRM not configured");
  return contactByEmail(config, email);
}

type GrowthLead = {contact:string;website:string;email:string};
async function ensureGrowthProfile(lead: GrowthLead) {
  const {config, record, created} = await growthContact(lead.email);
  const website = "https://" + lead.website;
  const fields: Record<string,string> = {};
  if (!record.firstName && !record.lastName) Object.assign(fields, splitName(lead.contact));
  if (!record.website) fields.website = website;
  if (created) fields.source = "Growth Plan";
  if (Object.keys(fields).length) {
    await call(config, "/contacts/" + record.id, {method:"PUT",body:fields});
  }
  return {config,record};
}
const startedTag = "Growth Plan Started";
const completedTag = "Growth Plan Completed";

// Use the additive endpoint. The follow-up audience is Started without Completed.
async function tagGrowthContact(config: Config, id: string, completed: boolean) {
  const tags = completed ? [startedTag, completedTag] : [startedTag];
  const result = await call<{ success?: boolean; tags?: string[] }>(
    config,
    "/contacts/" + id + "/tags",
    { method: "POST", body: { tags } },
  );
  if (result.success === false) throw Error("Growth Plan tagging failed");
  // Only report our two stage flags. Never log other CRM tags or contact details.
  const returned = new Set(Array.isArray(result.tags) ? result.tags.map(tag => String(tag).toLowerCase()) : []);
  console.info("Growth Plan tags accepted", completed ? "complete" : "start", "started="+returned.has(startedTag.toLowerCase()),"completed="+returned.has(completedTag.toLowerCase()));
}

// If a tag request fails, retry the tag without appending the same note again.
const pendingTags = new Map<string, number>();
async function saveGrowthStage(config:Config,id:string,text:string,completed:boolean) {
  const key=createHash("sha256").update(JSON.stringify([id,text,completed])).digest("hex");
  for(const [k,expires] of pendingTags) if(expires<Date.now())pendingTags.delete(k);
  if(!pendingTags.has(key)){
    await addNote(config,id,text);
    pendingTags.set(key,Date.now()+3600000);
  }
  try {
    await tagGrowthContact(config,id,completed);
  } catch {
    await new Promise(resolve=>setTimeout(resolve,350));
    await tagGrowthContact(config,id,completed);
  }
  pendingTags.delete(key);
}

export async function saveGrowthLead(lead:GrowthLead){
  const {config,record}=await ensureGrowthProfile(lead);
  const website="https://"+lead.website;
  await saveGrowthStage(config,record.id,[
    "Growth Plan · Step 1 completed",
    "Name: "+lead.contact,
    "Email: "+lead.email,
    "Website: "+website,
    "Contact details only. A submitted brief appears as a separate note."
  ].join("\n"),false);
  return record.id;
}

export async function saveGrowthBrief(lead:GrowthLead,text:string){
  const {config,record} = await ensureGrowthProfile(lead);
  await saveGrowthStage(config,record.id,text,true);
  return record.id;
}
