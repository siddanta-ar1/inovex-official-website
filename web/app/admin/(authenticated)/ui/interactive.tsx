"use client";

import { useId, useState, type ReactNode } from "react";
import { ActionButton } from "../../../components/action-button";
import { SearchIcon } from "../../../components/icons";
import {
  buttonClass,
  iconButtonClass,
  type ButtonSize,
  type ButtonVariant,
} from "./styles";

/*
 * The interactive half of the kit.
 *
 * Kept apart from chrome.tsx because that file is imported by server
 * components; marking it "use client" would drag every panel's static markup
 * into the client bundle for the sake of three controls.
 */

/* -------------------------------------------------------------------------- */
/* Actions                                                                     */
/* -------------------------------------------------------------------------- */

/**
 * A control that would mutate something.
 *
 * Every write in this panel is still a stub — see the note in
 * app/lib/admin-data.ts — so these route through <ActionButton>, which opens a
 * focus-trapped confirmation dialog and then closes it without doing anything.
 * That is deliberate: a button that silently does nothing reads as broken,
 * whereas a confirm step that resolves to nothing reads as unwired, which is
 * what it is. When the admin API lands, the handler goes here and every call
 * site already has its confirmation copy written.
 */
export function AdminAction({
  children,
  variant = "secondary",
  size = "md",
  className = "",
  title,
  actionText,
  ...props
}: {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  title: string;
  actionText: string;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title">) {
  return (
    <ActionButton
      {...props}
      actionText={actionText}
      className={buttonClass({ variant, size, className })}
      title={title}
    >
      {children}
    </ActionButton>
  );
}

/** Icon-only variant of <AdminAction>. `label` is required — the glyph alone names nothing. */
export function AdminIconAction({
  children,
  label,
  variant = "ghost",
  title,
  actionText,
  ...props
}: {
  children: ReactNode;
  label: string;
  variant?: ButtonVariant;
  title: string;
  actionText: string;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title">) {
  return (
    <ActionButton
      {...props}
      actionText={actionText}
      aria-label={label}
      className={iconButtonClass({ variant })}
      title={title}
    >
      {children}
    </ActionButton>
  );
}

/* -------------------------------------------------------------------------- */
/* Toolbar                                                                     */
/* -------------------------------------------------------------------------- */

/** The strip above a table: search on the left, filters and actions on the right. */
export function Toolbar({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 rounded-lg border border-card-border bg-paper-white p-4 lg:flex-row lg:items-center lg:justify-between">
      {children}
    </div>
  );
}

/**
 * Controlled search box. The panels that use it filter their own rows, so this
 * genuinely narrows the table rather than decorating it.
 */
export function SearchField({
  value,
  onChange,
  label,
  placeholder,
  resultCount,
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder: string;
  /** Announced politely as the user types, so the effect is not visual-only. */
  resultCount?: number;
}) {
  const id = useId();

  return (
    <div className="relative w-full lg:max-w-sm">
      <label className="sr-only" htmlFor={id}>
        {label}
      </label>
      <SearchIcon
        aria-hidden
        className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-outline"
      />
      <input
        autoComplete="off"
        className="w-full rounded-sm border border-card-border-strong bg-surface-container-lowest py-2.5 pl-11 pr-3 font-body text-body-md text-ink-black transition-colors placeholder:text-outline hover:border-outline focus:border-primary"
        id={id}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        type="search"
        value={value}
      />
      {resultCount !== undefined ? (
        <span aria-live="polite" className="sr-only">
          {resultCount} {resultCount === 1 ? "result" : "results"}
        </span>
      ) : null}
    </div>
  );
}

/**
 * Single-select filter row.
 *
 * Built as radio inputs rather than buttons: the options are mutually
 * exclusive, so arrow keys should move between them and the selected one should
 * be announced as checked. A row of <button>s gets none of that for free.
 */
export function FilterChips<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { id: T; label: string; count?: number }[];
  value: T;
  onChange: (value: T) => void;
  label: string;
}) {
  const name = useId();

  return (
    <div
      aria-label={label}
      className="scrollbar-hide -mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-1 lg:pb-0"
      role="radiogroup"
    >
      {options.map((option) => {
        const selected = option.id === value;
        return (
          <label
            key={option.id}
            className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 font-code text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent-electric ${
              selected
                ? "border-primary bg-primary text-on-primary"
                : "border-card-border-strong bg-surface-container-lowest text-on-surface-variant hover:border-outline hover:text-ink-black"
            }`}
          >
            <input
              checked={selected}
              className="sr-only"
              name={name}
              onChange={() => onChange(option.id)}
              type="radio"
              value={option.id}
            />
            {option.label}
            {option.count !== undefined ? (
              <span className={selected ? "opacity-80" : "text-outline"}>
                {option.count}
              </span>
            ) : null}
          </label>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Toggle                                                                      */
/* -------------------------------------------------------------------------- */

/**
 * On/off switch.
 *
 * A real <button role="switch"> rather than a styled checkbox, so the state is
 * announced as on/off. `onChange` is optional: the settings panel uses it to
 * show the switch responding while the write itself is still a stub.
 */
export function Toggle({
  label,
  defaultOn = false,
  onLabel = "Enabled",
  offLabel = "Disabled",
}: {
  label: string;
  defaultOn?: boolean;
  onLabel?: string;
  offLabel?: string;
}) {
  const [on, setOn] = useState(defaultOn);

  return (
    <div className="flex items-center gap-3">
      <button
        aria-checked={on}
        aria-label={label}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors ${
          on ? "border-primary bg-primary" : "border-card-border-strong bg-surface-container-highest"
        }`}
        onClick={() => setOn((value) => !value)}
        role="switch"
        type="button"
      >
        <span
          className={`inline-block size-4 rounded-full bg-paper-white shadow-1 transition-transform ${
            on ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
      <span className="font-code text-sm text-on-surface-variant">
        {on ? onLabel : offLabel}
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Pagination                                                                  */
/* -------------------------------------------------------------------------- */

/**
 * Page stepper. Disabled at both ends rather than hidden, so the control does
 * not shift position as you move through pages.
 */
export function Pagination({
  page,
  pageCount,
  onChange,
}: {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
}) {
  return (
    <nav aria-label="Pagination" className="flex items-center gap-2">
      <button
        className={buttonClass({ variant: "secondary", size: "sm" })}
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        type="button"
      >
        Previous
      </button>
      <span className="px-2 font-code text-xs text-on-surface-variant">
        {page} / {pageCount}
      </span>
      <button
        className={buttonClass({ variant: "secondary", size: "sm" })}
        disabled={page >= pageCount}
        onClick={() => onChange(page + 1)}
        type="button"
      >
        Next
      </button>
    </nav>
  );
}
