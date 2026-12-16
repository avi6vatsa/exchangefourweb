/**
 * First-touch attribution capture.
 *
 * Where someone came from only exists for one moment: the URL parameters and
 * `document.referrer` are present on the landing page and gone by the time
 * anyone reaches /contact. Reading them at submit time yields nothing, so they
 * are captured on arrival and held until a form is actually sent.
 *
 * "First touch" is deliberate — the stored value is never overwritten while it
 * is still valid. Someone who arrives on an ad, reads three articles over a
 * week and then enquires is still credited to the ad, not to the last page they
 * happened to be on.
 *
 * Note this is stored in the visitor's browser for up to 90 days for marketing
 * attribution, which is closer to the ad-storage consent category than to
 * analytics. The cookie and privacy policies need a line covering it.
 */

const STORAGE_KEY = "e4.attribution";
const MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000;

export type Attribution = {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  landingPage?: string;
  referrer?: string;
  capturedAt: string;
};

/** Trim and cap, so a hand-edited URL cannot push arbitrary bulk into GHL. */
function clean(value: string | null): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed.slice(0, 255) : undefined;
}

/** Only an external referrer says anything — our own pages are noise. */
function externalReferrer(): string | undefined {
  const raw = document.referrer;
  if (!raw) return undefined;
  try {
    const url = new URL(raw);
    return url.host === window.location.host
      ? undefined
      : clean(url.origin + url.pathname);
  } catch {
    return undefined;
  }
}

function readStored(): Attribution | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Attribution;
    const age = Date.now() - new Date(parsed.capturedAt).getTime();
    if (!Number.isFinite(age) || age > MAX_AGE_MS) return null;
    return parsed;
  } catch {
    // Private mode, blocked storage, or something else wrote to this key.
    return null;
  }
}

/**
 * Records the current arrival if nothing valid is stored yet. Safe to call on
 * every page — it no-ops once a first touch exists.
 */
export function captureFirstTouch(): void {
  if (typeof window === "undefined") return;
  if (readStored()) return;

  // Standalone Services pages navigate to Contact with a full document load.
  // Carry their campaign across this handoff without storing arbitrary URL
  // parameters or adding tracking code to pages that have no contact form.
  let landing = new URL(window.location.href);
  const hasCampaign = (url: URL) =>
    ["utm_source", "utm_medium", "utm_campaign"].some((key) =>
      url.searchParams.has(key),
    );
  if (document.referrer && !hasCampaign(landing)) {
    try {
      const from = new URL(document.referrer);
      if (
        from.origin === landing.origin &&
        [
          "/",
          "/services",
          "/ai-marketing",
          "/ai-automation",
          "/conversational-ai",
        ].includes(from.pathname)
      ) {
        landing = from;
      }
    } catch {
      // An invalid referrer does not prevent an enquiry.
    }
  }
  const params = landing.searchParams;
  const captured: Attribution = {
    utmSource: clean(params.get("utm_source")),
    utmMedium: clean(params.get("utm_medium")),
    utmCampaign: clean(params.get("utm_campaign")),
    landingPage: clean(landing.pathname),
    referrer: externalReferrer(),
    capturedAt: new Date().toISOString(),
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(captured));
  } catch {
    // Nothing to do — the submission simply carries no attribution.
  }
}

export function readAttribution(): Attribution | null {
  if (typeof window === "undefined") return null;
  return readStored();
}
