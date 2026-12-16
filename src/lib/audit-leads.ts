import { after } from "next/server";
import { captureEnquiry, getGhlConfig, type Enquiry } from "@/lib/ghl";

export function retiredAddress(email: unknown) {
  return (
    typeof email === "string" &&
    email.trim().toLowerCase() === "dev@exchangefour.com"
  );
}

// Only called once the audit service has validated and accepted the request.
// Keep private report keys, IPs and the mail delivery simulator out of the CRM.
export function recordAuditLead(
  lead: Enquiry & { audit: NonNullable<Enquiry["audit"]> },
) {
  if (
    lead.email.toLowerCase() === "delivered@resend.dev" ||
    retiredAddress(lead.email)
  )
    return;
  const tag = lead.audit.tag;
  after(async () => {
    const config = getGhlConfig();
    if (!config) {
      console.error("Audit CRM configuration missing", tag);
      return;
    }
    for (const delay of [0, 1000, 5000]) {
      if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
      try {
        await captureEnquiry(config, lead);
        console.info("Audit CRM saved", tag);
        return;
      } catch {
        // The shared writer reuses the contact, note and open opportunity on retry.
      }
    }
    console.error("Audit CRM delivery incomplete", tag);
  });
}
