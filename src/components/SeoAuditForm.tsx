"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Script from "next/script";
import { useState, type ReactNode } from "react";
import { useForm, useWatch } from "react-hook-form";
import {
  US_STATES,
  seoAuditFormSchema,
  type SeoAuditForm as FormData,
  type SeoAuditStatus,
} from "@/lib/seo-audit/schema";

const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "/contact";
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const book = (
  <a href={BOOKING_URL} className="underline underline-offset-2">
    book a call
  </a>
);

const MESSAGES: Record<Exclude<SeoAuditStatus, "queued" | "invalid">, ReactNode> = {
  non_us: <>These reports only cover US businesses for now. If you&rsquo;d still like to talk, {book}.</>,
  duplicate: (
    <>
      We already have a request for this website from the last 30 days, or one from this email today. If the report
      went out, it&rsquo;s in your inbox. Check your spam folder too. Can&rsquo;t find it? {book} and we&rsquo;ll go
      through it with you.
    </>
  ),
  rate_limited: <>That&rsquo;s a lot of reports from one connection today. Try again tomorrow.</>,
  error: <>Something broke on our side and your request didn&rsquo;t go through. Try again in a minute.</>,
};

const inputClass =
  "w-full border-b border-current/20 bg-transparent py-3 text-base outline-none placeholder:text-current/40 focus:border-current/60 transition-colors";
const labelClass = "mb-1 block text-xs font-medium uppercase tracking-widest text-text-muted";

function Err({ msg }: { msg?: string }) {
  return msg ? <p className="mt-1 text-xs text-[#ac243c]">{msg}</p> : null;
}

export default function SeoAuditForm() {
  const [expanded, setExpanded] = useState(false);
  const router = useRouter();
  const [startedAt] = useState(() => Date.now());
  const [message, setMessage] = useState<ReactNode>(null);
  const {
    register,
    handleSubmit,
    trigger,
    setFocus,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(seoAuditFormSchema), defaultValues: { competitors: ["", "", ""] } });
  const market = useWatch({ control, name: "market" });
  const local = market === "local" || market === "both";

  async function onSubmit(data: FormData) {
    setMessage(null);
    const turnstile = (document.querySelector('[name="cf-turnstile-response"]') as HTMLInputElement | null)?.value;
    let status: SeoAuditStatus = "error";
    try {
      const res = await fetch("/api/seo-audit", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, started_at: startedAt, turnstile_token: turnstile || undefined }),
      });
      const body = (await res.json()) as { status: SeoAuditStatus; errors?: Record<string, string[]> };
      status = body.status;
      if (status === "invalid") {
        for (const [field, msgs] of Object.entries(body.errors ?? {})) {
          if (field in seoAuditFormSchema.shape) {
            setError(field as keyof FormData, { message: msgs[0] });
          } else {
            setMessage(msgs[0]);
          }
        }
        return;
      }
    } catch {
      status = "error";
    }
    if (status === "queued") {
      router.push("/seo-audit/thank-you");
      return;
    }
    setMessage(MESSAGES[status as keyof typeof MESSAGES] ?? MESSAGES.error);
  }

  return (
    <form className={expanded ? "intake open" : "intake"} noValidate
      onSubmit={async (event) => {
        if (expanded) return handleSubmit(onSubmit)(event);
        event.preventDefault();
        if (await trigger("website", { shouldFocus: true })) {
          setExpanded(true);
          requestAnimationFrame(() => setFocus("business_name"));
        }
      }}>
      <div className="space-y-6">
        <div aria-hidden="true" className="absolute left-[-9999px] w-px overflow-hidden">
          <input {...register("company_site")} type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="entry">
          <label htmlFor="website" className="sr-only">Your website</label>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>
          </svg>
          <input id="website" {...register("website")} type="text" inputMode="url" autoComplete="url"
            placeholder="Enter your website" maxLength={300} autoCapitalize="none" />
          {!expanded && <button className="action" type="submit">Start my free audit <span aria-hidden="true">→</span></button>}
        </div>
        <Err msg={errors.website?.message} />
        {!expanded && <p className="fine">US businesses only · No credit card required</p>}
        {expanded && <>
        <h2>Tell us about your business</h2>
        <div>
          <label htmlFor="business_name" className={labelClass}>Business name</label>
          <input id="business_name" {...register("business_name")} type="text" maxLength={120} className={inputClass} />
          <Err msg={errors.business_name?.message} />
        </div>

        <div>
          <label htmlFor="offer" className={labelClass}>What you sell</label>
          <input id="offer" {...register("offer")} type="text" placeholder="Your main product or service"
            maxLength={300} className={inputClass} />
          <Err msg={errors.offer?.message} />
        </div>

        <div>
          <label htmlFor="customer" className={labelClass}>Who do you serve?</label>
          <input id="customer" {...register("customer")} type="text"
            placeholder="e.g. Homeowners with a termite problem" maxLength={300} className={inputClass} />
          <Err msg={errors.customer?.message} />
        </div>

        <fieldset>
          <legend className={labelClass}>Where are your customers?</legend>
          <div className="mt-2 space-y-2 text-sm">
            {[
              ["local", "In my local area"],
              ["online", "Nationwide or online"],
              ["both", "Both"],
            ].map(([value, label]) => (
              <label key={value} className="flex items-center gap-3">
                <input {...register("market")} type="radio" value={value} className="h-4 w-4 accent-current" />
                {label}
              </label>
            ))}
          </div>
          <Err msg={errors.market?.message} />
        </fieldset>

        {local && (
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label htmlFor="city" className={labelClass}>City</label>
              <input id="city" {...register("city")} type="text" maxLength={120} className={inputClass} />
              <Err msg={errors.city?.message} />
            </div>
            <div>
              <label htmlFor="state" className={labelClass}>State</label>
              <select id="state" {...register("state")} defaultValue="" className={`${inputClass} [&>option]:text-black`}>
                <option value="" disabled>Choose</option>
                {US_STATES.map(([code, name]) => (
                  <option key={code} value={code}>{name}</option>
                ))}
                <option value="outside_us">Outside the US</option>
              </select>
              <Err msg={errors.state?.message} />
            </div>
          </div>
        )}

        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input id="email" {...register("email")} type="email" placeholder="Where we send the report"
            maxLength={256} className={inputClass} />
          <Err msg={errors.email?.message} />
        </div>

        <details className="group text-sm">
          <summary className="cursor-pointer select-none text-text-muted">Help us be more precise (optional)</summary>
          <div className="mt-4 space-y-6">
            <div>
              <label htmlFor="keywords" className={labelClass}>Searches you want to win</label>
              <input id="keywords" {...register("keywords")} type="text"
                placeholder="termite inspection, pest control ann arbor" maxLength={500} className={inputClass} />
            </div>
            <div>
              <span className={labelClass}>Up to 3 competitor websites</span>
              {[0, 1, 2].map((i) => (
                <input key={i} {...register(`competitors.${i}` as const)} type="text" aria-label={`Competitor ${i + 1}`}
                  placeholder="competitor.com" maxLength={300} className={inputClass} />
              ))}
            </div>
            <div>
              <label htmlFor="known_issues" className={labelClass}>Anything you already know is wrong</label>
              <textarea id="known_issues" {...register("known_issues")} rows={3} maxLength={500}
                className={`${inputClass} resize-none`} />
            </div>
          </div>
        </details>

        {TURNSTILE_SITE_KEY && (
          <>
            <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
            <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} />
          </>
        )}

        {message && <p role="alert" className="text-sm text-[#ac243c]">{message}</p>}

        <button type="submit" disabled={isSubmitting}
          className="action">
          {isSubmitting ? "Sending…" : "Send me my free report"}
        </button>

        <p className="text-xs text-text-muted">
          We&rsquo;ll email your report to this address and may follow up about it. That&rsquo;s it. See our{" "}
          <a href="/legals/privacy-policy" className="underline underline-offset-2">privacy policy</a>.
        </p>
        </>}
      </div>
    </form>
  );
}
