"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useEffect, useId, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  EMAILJS_PUBLIC_KEY,
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
  isEmailJsConfigured,
} from "@/lib/emailjs";
import { captureFirstTouch, readAttribution } from "@/lib/attribution";
import FormField from "@/components/FormField";

/**
 * Field names are `yourname` / `youremail` / `field` / `checkbox` to match the
 * previous site exactly. Those are the variable names its EmailJS template
 * resolves, because the old page used `sendForm`, which derives params from the
 * input `name` attributes. Renaming them would deliver emails with blank values.
 *
 * maxlength mirrors the original markup (256 / 256 / 5000).
 */
const schema = z.object({
  yourname: z.string().trim().min(1, "This field is required.").max(256),
  youremail: z
    .string()
    .trim()
    .min(1, "This field is required.")
    .email("Please enter a valid email.")
    .max(256),
  field: z.string().trim().min(1, "This field is required.").max(5000),
  checkbox: z.literal(true, {
    error: "This field is required.",
  }),
  // Honeypot. Hidden from real users so it must stay empty. Only stops bots
  // that execute JS and fill every field, but it costs nothing.
  company: z.string().max(0).optional(),
});

type FormData = z.infer<typeof schema>;

export default function ContactForm({ compact = false }: { compact?: boolean }) {
  /* The form renders twice on some pages (inline and in the footer CTA), so ids
     have to be unique per instance or the labels would point at the wrong
     inputs — `useId` is what makes htmlFor safe here. */
  const fieldId = useId();
  const id = (name: string) => `${fieldId}-${name}`;
  const errorId = (name: string) => `${fieldId}-${name}-error`;

  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  /* Records where this visit came from if nothing is stored yet. It belongs on
     every page really — this only covers people who reach a form — but the form
     is where it is actually used, and a visitor who never sees one has nothing
     to attribute. */
  useEffect(() => {
    captureFirstTouch();
  }, []);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  /**
   * Writes the enquiry to our server first, which records it in the CRM.
   *
   * Returns whether it succeeded rather than throwing: this is the durable half
   * of the submission, but a failure here must not stop the notification going
   * out. Losing the CRM record is bad; losing the enquiry entirely is worse.
   */
  async function record(data: FormData): Promise<boolean> {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.yourname,
          email: data.youremail,
          message: data.field,
          consent: true,
          attribution: readAttribution(),
        }),
      });
      if (!res.ok) console.error("Contact capture failed:", res.status);
      return res.ok;
    } catch (error) {
      console.error("Contact capture error:", error);
      return false;
    }
  }

  async function onSubmit(data: FormData) {
    setErrorMessage(null);

    const recorded = await record(data);

    if (!isEmailJsConfigured()) {
      /* No notifier configured. If the enquiry is in the CRM it is not lost, so
         say so rather than telling someone their message vanished. */
      if (recorded) {
        setStatus("success");
        reset();
        return;
      }
      setErrorMessage("The form is not configured. Please email us directly.");
      setStatus("error");
      return;
    }

    try {
      /* `send` rather than `sendForm`: it takes the validated, trimmed values
         instead of re-reading the DOM, needs no ref, and keeps the honeypot out
         of the payload. The keys are exactly the params `sendForm` would have
         produced, so the existing template is unaffected. */
      await emailjs.send(
        EMAILJS_SERVICE_ID!,
        EMAILJS_TEMPLATE_ID!,
        {
          yourname: data.yourname,
          youremail: data.youremail,
          field: data.field,
          checkbox: "Yes",
        },
        {
          publicKey: EMAILJS_PUBLIC_KEY!,
          // There is no server in this path, so these are the only limits
          // available: refuse headless browsers, and throttle repeat sends
          // from the same visitor.
          blockHeadless: true,
          limitRate: { throttle: 60_000 },
        },
      );

      setStatus("success");
      reset();
    } catch (error) {
      // EmailJS rejects with { status, text }. Surface nothing from it beyond a
      // generic line — it can echo account detail — but keep the real reason in
      // the console for debugging.
      console.error("EmailJS error:", error);

      /* The notification failed, but if the enquiry reached the CRM a human
         will still see it. Only both paths failing is a real failure, and only
         then is it honest to ask someone to try again. */
      if (recorded) {
        setStatus("success");
        reset();
        return;
      }

      setErrorMessage(
        "Could not send your message. Please try again or email us directly.",
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      // The form is replaced rather than added to, so without a live region a
      // screen reader gets no announcement that anything happened.
      <div className="max-w-md py-8" role="status" aria-live="polite">
        <h3 className="mb-2 text-2xl font-medium">Thank you</h3>
        <p className="text-text-muted">
          Your form was submitted successfully. We will get back to you as soon
          as possible.
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full border-b border-current/20 bg-transparent py-3 text-base outline-none placeholder:text-current/40 focus:border-current/60 transition-colors";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="w-full max-w-md"
    >
      <div className={compact ? "space-y-4" : "space-y-6"}>
        <div aria-hidden="true" className="absolute left-[-9999px] w-px overflow-hidden">
          <input
            {...register("company")}
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <FormField
          label="Name"
          id={id("yourname")}
          errorId={errorId("yourname")}
          error={errors.yourname?.message}
          registration={register("yourname")}
          className={inputClass}
          placeholder="Name"
          maxLength={256}
          autoComplete="name"
        />

        <FormField
          label="Email"
          id={id("youremail")}
          errorId={errorId("youremail")}
          error={errors.youremail?.message}
          registration={register("youremail")}
          className={inputClass}
          placeholder="Email"
          maxLength={256}
          type="email"
          autoComplete="email"
        />

        <FormField
          label="Message"
          id={id("field")}
          errorId={errorId("field")}
          error={errors.field?.message}
          registration={register("field")}
          className={inputClass}
          placeholder="Message"
          maxLength={5000}
          rows={compact ? 3 : 4}
        />

        <div>
          <label htmlFor={id("checkbox")} className="flex items-start gap-3 text-sm">
            <input
              {...register("checkbox")}
              id={id("checkbox")}
              type="checkbox"
              aria-required="true"
              aria-invalid={errors.checkbox ? true : undefined}
              aria-describedby={errors.checkbox ? errorId("checkbox") : undefined}
              className="mt-1 h-4 w-4 shrink-0 accent-current"
            />
            <span>
              You agree to our{" "}
              <a href="/legals/privacy-policy" className="underline underline-offset-2">
                privacy policy.
              </a>
            </span>
          </label>
          {errors.checkbox && (
            <p id={errorId("checkbox")} role="alert" className="mt-1 text-xs text-error">
              {errors.checkbox.message}
            </p>
          )}
        </div>

        {status === "error" && (
          <p role="alert" className="text-sm text-error">
            {errorMessage ?? "Something went wrong while submitting the form."}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          /* bg-text, not bg-current. `currentColor` for background-color
             resolves against this element's OWN color, and `text-bg` sets that
             color to the page background — so the two together painted a
             171x52 button in background-on-background at a 1:1 contrast ratio.
             It was there, focusable and clickable, just completely invisible:
             the only way to send the form was to press Enter in a field. */
          className="group relative mt-2 inline-block overflow-hidden bg-text px-10 py-4 text-sm font-medium tracking-wide text-bg transition-opacity disabled:opacity-60"
        >
          {isSubmitting ? "Please wait..." : "Send Message"}
        </button>
      </div>
    </form>
  );
}
