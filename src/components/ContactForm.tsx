"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useEffect, useId, useState } from "react";
import { captureFirstTouch, readAttribution } from "@/lib/attribution";
import FormField from "@/components/FormField";

const schema = z.object({
  yourname: z.string().trim().min(1, "Enter your name.").max(256),
  youremail: z
    .string()
    .trim()
    .min(1, "This field is required.")
    .email("Please enter a valid email.")
    .max(256),
  phone: z
    .string()
    .trim()
    .max(32)
    .refine(
      (value) =>
        !value ||
        (/^\+?[\d ().-]*$/.test(value) &&
          /^\d{7,15}$/.test(value.replace(/\D/g, ""))),
      "Enter a phone number with 7 to 15 digits.",
    )
    .optional(),
  field: z
    .string()
    .trim()
    .min(1, "Tell us what you’d like help with.")
    .max(5000),
  checkbox: z.literal(true, {
    error: "Please agree to the privacy policy to continue.",
  }),
  // Honeypot. Hidden from real users so it must stay empty. Only stops bots
  // that execute JS and fill every field, but it costs nothing.
  company: z.string().max(0).optional(),
});

type FormData = z.infer<typeof schema>;

export default function ContactForm({
  compact = false,
  contactPage = false,
}: {
  compact?: boolean;
  contactPage?: boolean;
}) {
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

  async function onSubmit(data: FormData) {
    setErrorMessage(null);
    setStatus("idle");
    try {
      const response = await fetch("/api/contact", {
        signal: AbortSignal.timeout?.(65_000),
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.yourname,
          email: data.youremail,
          phone: data.phone || undefined,
          message: data.field,
          company: data.company,
          consent: data.checkbox,
          attribution: readAttribution(),
        }),
      });
      if (response.status === 429) {
        setErrorMessage(
          "Too many attempts. Try again in 10 minutes or email us directly.",
        );
      } else if (response.status === 400) {
        setErrorMessage("Check your details and try again.");
      } else if (response.ok) {
        const result = await response.json();
        if (result.ok === true && result.recorded === true) {
          setStatus("success");
          reset();
          return;
        }
      }
    } catch {
      // Keep the draft intact if the connection drops or the response is incomplete.
    }
    setStatus("error");
  }

  if (status === "success") {
    return (
      <div
        className="enquiry-success max-w-md py-8"
        role="status"
        aria-live="polite"
      >
        <svg width="54" height="54" viewBox="0 0 54 54" aria-hidden="true">
          <circle cx="27" cy="27" r="26" fill="#e5f2fc" />
          <path
            d="m16 28 7 7 15-16"
            stroke="#2e6195"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
        <h3 className="mt-5 mb-2 text-2xl font-medium">
          Thanks for getting in touch.
        </h3>
        <p className="text-text-muted">
          Your message is with the Exchange Four team. We’ll read it and get
          back to you.
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full border-b border-current/20 bg-transparent py-3 text-base outline-none placeholder:text-current/40 focus:border-current/60 transition-colors";

  return (
    <form
      method="post"
      aria-label="Contact Exchange Four"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="w-full max-w-md"
    >
      <div
        className={
          contactPage ? "enquiry-fields" : compact ? "space-y-4" : "space-y-6"
        }
      >
        <div
          aria-hidden="true"
          className="absolute left-[-9999px] w-px overflow-hidden"
        >
          <input
            {...register("company")}
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <FormField
          label={contactPage ? "Your name" : "Name"}
          id={id("yourname")}
          errorId={errorId("yourname")}
          error={errors.yourname?.message}
          registration={register("yourname")}
          className={inputClass}
          placeholder={contactPage ? "Full name" : "Name"}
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
          placeholder={contactPage ? "you@company.com" : "Email"}
          maxLength={256}
          type="email"
          autoComplete="email"
        />

        {contactPage && (
          <FormField
            label="Callback number"
            optional="optional"
            id={id("phone")}
            errorId={errorId("phone")}
            error={errors.phone?.message}
            registration={register("phone")}
            className={inputClass}
            placeholder="Include your country code"
            maxLength={32}
            type="tel"
            autoComplete="tel"
          />
        )}

        <FormField
          label={contactPage ? "What would you like help with?" : "Message"}
          id={id("field")}
          errorId={errorId("field")}
          error={errors.field?.message}
          registration={register("field")}
          className={inputClass}
          placeholder={
            contactPage
              ? "For example, we get enquiries at night and lose them before we can reply."
              : "Message"
          }
          maxLength={5000}
          rows={compact || contactPage ? 3 : 4}
        />

        <div>
          <label
            htmlFor={id("checkbox")}
            className="flex items-start gap-3 text-sm"
          >
            <input
              {...register("checkbox")}
              id={id("checkbox")}
              type="checkbox"
              aria-required="true"
              aria-invalid={errors.checkbox ? true : undefined}
              aria-describedby={
                errors.checkbox ? errorId("checkbox") : undefined
              }
              className="mt-1 h-4 w-4 shrink-0 accent-current"
            />
            <span>
              I agree to the{" "}
              <a
                href="/legals/privacy-policy"
                target="_blank"
                rel="noopener"
                className="underline underline-offset-2"
              >
                privacy policy.
              </a>
            </span>
          </label>
          {errors.checkbox && (
            <p
              id={errorId("checkbox")}
              role="alert"
              className="mt-1 text-xs text-error"
            >
              {errors.checkbox.message}
            </p>
          )}
        </div>

        {status === "error" && (
          <p role="alert" className="text-sm text-error">
            {errorMessage ??
              "We couldn’t confirm delivery. Your message is still here. Try again or email us."}{" "}
            <a className="underline" href="mailto:avi@exchangefour.com">
              avi@exchangefour.com
            </a>
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="group relative mt-2 inline-block overflow-hidden bg-text px-10 py-4 text-sm font-medium tracking-wide text-bg transition-opacity disabled:opacity-60"
        >
          {isSubmitting
            ? "Sending…"
            : status === "error"
              ? "Try again"
              : "Send message"}
          {contactPage && (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.7"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 19 19 5M7 5h12v12" />
            </svg>
          )}
        </button>
      </div>
    </form>
  );
}
