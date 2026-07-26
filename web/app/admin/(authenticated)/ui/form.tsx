import type { ReactNode } from "react";

/*
 * Form fields for the settings panel and every inline editor.
 *
 * Every control here takes a real `label`. The search inputs on the old
 * applications and content panels were placeholder-only, which leaves a screen
 * reader announcing an unlabelled textbox — and the placeholder disappears the
 * moment anything is typed, so the field loses its name for everyone. Where a
 * visible label would be redundant, `labelHidden` keeps it in the accessibility
 * tree rather than dropping it.
 */

const CONTROL =
  "w-full rounded-sm border border-card-border-strong bg-surface-container-lowest px-3 py-2.5 font-body text-body-md text-ink-black transition-colors placeholder:text-outline hover:border-outline focus:border-primary";

export function Field({
  label,
  htmlFor,
  hint,
  error,
  children,
  labelHidden = false,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
  children: ReactNode;
  labelHidden?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        className={
          labelHidden
            ? "sr-only"
            : "font-code text-sm font-medium text-on-surface-variant"
        }
        htmlFor={htmlFor}
      >
        {label}
      </label>

      {children}

      {hint && !error ? (
        <p className="text-sm text-outline" id={`${htmlFor}-hint`}>
          {hint}
        </p>
      ) : null}

      {error ? (
        <p className="text-sm text-error" id={`${htmlFor}-error`} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TextInput({
  id,
  hint,
  error,
  className = "",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  hint?: string;
  error?: string;
}) {
  return (
    <input
      {...props}
      aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
      aria-invalid={error ? true : undefined}
      className={`${CONTROL} ${error ? "border-error" : ""} ${className}`.trim()}
      id={id}
    />
  );
}

export function Textarea({
  id,
  hint,
  error,
  className = "",
  rows = 4,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  id: string;
  hint?: string;
  error?: string;
}) {
  return (
    <textarea
      {...props}
      aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
      aria-invalid={error ? true : undefined}
      className={`${CONTROL} resize-y ${error ? "border-error" : ""} ${className}`.trim()}
      id={id}
      rows={rows}
    />
  );
}

export function Select({
  id,
  hint,
  options,
  className = "",
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & {
  id: string;
  hint?: string;
  options: { value: string; label: string }[];
}) {
  return (
    <select
      {...props}
      aria-describedby={hint ? `${id}-hint` : undefined}
      className={`${CONTROL} ${className}`.trim()}
      id={id}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

/** Groups related fields inside a settings panel. */
export function FieldSet({
  legend,
  description,
  children,
}: {
  legend: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <fieldset className="flex flex-col gap-5">
      <legend className="font-display text-headline-sm text-ink-black">
        {legend}
      </legend>
      {description ? (
        <p className="-mt-2 text-body-md text-on-surface-variant">{description}</p>
      ) : null}
      {children}
    </fieldset>
  );
}

/** Trailing action row for a form. Separated by a rule so it reads as a commit point. */
export function FormActions({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-3 border-t border-card-border pt-6">
      {children}
    </div>
  );
}

/**
 * A labelled row with a control on the right — the shape settings pages use for
 * one-line switches and short selects.
 */
export function SettingRow({
  title,
  description,
  control,
}: {
  title: string;
  description: string;
  control: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
      <div className="min-w-0">
        <p className="font-display text-button font-bold text-ink-black">{title}</p>
        <p className="mt-1 text-body-md text-on-surface-variant">{description}</p>
      </div>
      <div className="shrink-0">{control}</div>
    </div>
  );
}
