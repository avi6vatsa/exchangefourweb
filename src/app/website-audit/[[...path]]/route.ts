import { siteOrigin } from "@/lib/seo-audit/schema";
import { recordAuditLead, retiredAddress } from "@/lib/audit-leads";
import { z } from "zod";
import type { NextRequest } from "next/server";

export const dynamic = "force-dynamic";
const root = "/website-audit";
const report = /^\/website-audit\/report\/[A-Za-z0-9_-]{32}(?:\/pdf)?$/;
const unavailable = () => Response.json({error:"The audit service is temporarily unavailable. Please try again shortly."},{status:503});

const auditForm = z.object({
  email: z.string().trim().min(1), name: z.string().trim().min(1),
  website: z.string().trim().min(1), goal: z.string().trim().min(1),
  audience: z.string().trim().optional(),
});

async function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const post = req.method === "POST";
  if (post ? path !== root+"/start" : path !== root && !report.test(path)) {
    return new Response(null,{status:404});
  }
  const token=process.env.WEBSITE_AUDIT_TOKEN;
  if (!token) return unavailable();
  const headers=new Headers({"X-Audit-Token":token});
  let body: string | undefined;
  let lead: z.infer<typeof auditForm> | undefined;
  if (post) {
    const origin = process.env.NODE_ENV === "production" ? "https://www.exchangefour.com" : "http://"+req.headers.get("host");
    if (req.headers.get("origin") !== origin) return new Response(null,{status:403});
    if (req.headers.get("content-type")?.split(";")[0] !== "application/json") return new Response(null,{status:415});
    const size=Number(req.headers.get("content-length"));
    if (!(size>0 && size<=8192)) return new Response(null,{status:413});
    body=await req.text();
    if (Buffer.byteLength(body)>8192) return new Response(null,{status:413});
    try {
      const data = JSON.parse(body);
      if (retiredAddress(data?.email)) {
        return Response.json({error:"Use an active email address."},{status:400});
      }
      lead = auditForm.parse(data);
    } catch {
      return Response.json({error:"Please complete the audit form."},{status:400});
    }
    headers.set("Content-Type","application/json");
    headers.set("X-Audit-IP",req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() || "unknown");
  }
  try {
    const service=process.env.WEBSITE_AUDIT_URL || "http://website-audit.railway.internal:8080";
    const response=await fetch(service+(post?"/api/audits":path),{
      method:req.method, headers, body, cache:"no-store",redirect:"error",signal:AbortSignal.timeout(15000)
    });
    if (lead && response.status === 202) {
      const website = siteOrigin(lead.website) ?? "";
      recordAuditLead({
        name: lead.name, email: lead.email, attribution: null,
        audit: { title: "Website Audit", tag: "website-audit", website },
        message: [
          "Name: " + lead.name, website && "Website: " + website, "Goal: " + lead.goal,
          lead.audience && "Audience: " + lead.audience,
        ].filter(Boolean).join("\n"),
      });
    }
    const out=new Headers({
      "Cache-Control":"private, no-store", "Referrer-Policy":"no-referrer",
      "X-Content-Type-Options":"nosniff","X-Frame-Options":"DENY",
      "Content-Security-Policy":"default-src 'none'; style-src 'unsafe-inline'; img-src data:; font-src data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'; script-src "+(path===root?"'unsafe-inline'":"'none'")
    });
    if (path !== root) out.set("X-Robots-Tag","noindex, nofollow, noarchive");
    for (const field of ["content-type","content-disposition"]) {
      const value=response.headers.get(field);
      if(value) out.set(field,value);
    }
    return new Response(response.body,{status:response.status,headers:out});
  } catch {return unavailable()}
}

export const GET=proxy;
export const POST=proxy;
