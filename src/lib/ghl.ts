import { createHash } from "node:crypto";
import type { Attribution } from "@/lib/attribution";

/**
 * GoHighLevel lead capture (API v2 / LeadConnector).
 *
 * Server-only. The token is a Private Integration token with contacts and
 * opportunities write access — it must never reach the browser, which is why
 * none of these variables carry the NEXT_PUBLIC_ prefix.
 *
 * Two records get written per enquiry: the contact (the person, deduplicated by
 * email) and an opportunity (the card in the New Enquiry stage). Contact alone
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
    const detail = (await res.text()).slice(0, 300);
    throw new Error(`GHL ${init.method} ${path} → ${res.status}: ${detail}`);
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
  if (utmSource) return `Website form · ${utmSource}${utmMedium ? `/${utmMedium}` : ""}`;
  if (referrer) {
    try {
      return `Website form · ${new URL(referrer).host}`;
    } catch {
      return "Website form";
    }
  }
  return "Website form · direct";
}

async function upsertContact(config: Config, enquiry: Enquiry): Promise<string> {
  const { firstName, lastName } = splitName(enquiry.name);
  const body = {
    locationId: config.locationId,
    email: enquiry.email,
    firstName,
    lastName,
    source: sourceLabel(enquiry.attribution),
    tags: ["website-lead"],
    customFields: customFields(enquiry.attribution),
  };

  const result = await call<{ contact?: { id?: string } }>(config, "/contacts/upsert", {
    method: "POST",
    body,
  });

  const id = result.contact?.id;
  if (!id) throw new Error("GHL upsert returned no contact id");
  return id;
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
 * chasing them. On a failure to check we return false and accept a possible
 * duplicate — a duplicate card is recoverable, a dropped lead is not.
 */
async function hasOpenOpportunity(config: Config, contactId: string): Promise<boolean> {
  const query =
    `?location_id=${encodeURIComponent(config.locationId)}` +
    `&contact_id=${encodeURIComponent(contactId)}` +
    `&pipeline_id=${encodeURIComponent(config.pipelineId)}&status=open&limit=1`;

  try {
    const result = await call<{ opportunities?: unknown[] }>(
      config,
      `/opportunities/search${query}`,
      { method: "GET" },
    );
    return (result.opportunities ?? []).length > 0;
  } catch {
    return false;
  }
}

async function createOpportunity(config: Config, contactId: string, name: string): Promise<void> {
  await call(config, "/opportunities/", {
    method: "POST",
    body: {
      pipelineId: config.pipelineId,
      pipelineStageId: config.stageId,
      locationId: config.locationId,
      contactId,
      name: `Website enquiry — ${name}`,
      status: "open",
    },
  });
}

/** The enquiry text itself goes on a note; it is prose, not a field value. */
async function addNote(config: Config, contactId: string, body: string): Promise<void> {
  await call(config, `/contacts/${contactId}/notes`, { method: "POST", body: { body } });
}

function noteBody(enquiry: Enquiry, repeat: boolean): string {
  const a = enquiry.attribution;
  const lines = [
    repeat ? "Repeat website enquiry (existing card left in place)" : "Website enquiry",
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

/**
 * Records an enquiry. Throws if the contact cannot be written — that is the one
 * step whose failure means the lead was not captured at all.
 */
export async function captureEnquiry(
  config: Config,
  enquiry: Enquiry,
): Promise<CaptureResult> {
  const contactId = await upsertContact(config, enquiry);

  const repeat = seenRecently(contactId) || (await hasOpenOpportunity(config, contactId));
  if (!repeat) {
    await createOpportunity(config, contactId, enquiry.name);
    recentlyCarded.set(contactId, Date.now());
  }

  // The note is the least important write, so its failure must not discard a
  // lead that is already safely in the CRM.
  try {
    await addNote(config, contactId, noteBody(enquiry, repeat));
  } catch (error) {
    console.error("GHL note failed (contact and opportunity were written)", error);
  }

  return { contactId, opportunityCreated: !repeat };
}

// Use the same email upsert for both stages. Never replace tags, source or existing profile fields.
async function growthContact(email: string) {
  const config = getGhlConfig();
  if (!config) throw Error("CRM not configured");
  const result = await call<{contact?: {id: string; firstName?: string; lastName?: string; website?: string}; new?: boolean}>(config, "/contacts/upsert", {
    method: "POST", body: {locationId: config.locationId, email},
  });
  if (!result.contact?.id) throw Error("Contact unavailable");
  return {config, record: result.contact, created: result.new};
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
