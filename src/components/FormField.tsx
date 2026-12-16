import type { UseFormRegisterReturn } from "react-hook-form";

/**
 * One labelled field with its error message.
 *
 * The label is visually hidden because the design carries field names in
 * placeholders — but a placeholder is not an accessible name and it disappears
 * as soon as someone types, so the label has to exist regardless.
 *
 * Passing `rows` makes it a textarea. That is the only difference between the
 * three fields on the contact form, which is why they share one component
 * rather than three near-identical copies of the same aria wiring.
 */
export default function FormField({
  label,
  optional,
  id,
  errorId,
  error,
  registration,
  className,
  placeholder,
  maxLength,
  type = "text",
  autoComplete,
  rows,
}: {
  label: string;
  optional?: string;
  id: string;
  errorId: string;
  error?: string;
  registration: UseFormRegisterReturn;
  className: string;
  placeholder: string;
  maxLength: number;
  type?: "text" | "email" | "tel";
  autoComplete?: string;
  rows?: number;
}) {
  const shared = {
    ...registration,
    id,
    placeholder,
    maxLength,
    "aria-required": !optional,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
  } as const;

  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
        {optional && <span> ({optional})</span>}
      </label>

      {rows === undefined ? (
        <input
          {...shared}
          type={type}
          autoComplete={autoComplete}
          className={className}
        />
      ) : (
        <textarea
          data-lenis-prevent=""
          {...shared}
          rows={rows}
          className={`${className} resize-none`}
        />
      )}

      {error && (
        <p id={errorId} role="alert" className="mt-1 text-xs text-error">
          {error}
        </p>
      )}
    </div>
  );
}
