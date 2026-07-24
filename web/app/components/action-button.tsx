"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

interface ActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  actionText?: string;
  title?: string;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ActionButton({
  children,
  className,
  actionText = "Are you sure you want to perform this action?",
  title = "Confirm Action",
  onClick,
  ...props
}: ActionButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const headingId = useId();
  const descriptionId = useId();

  // Focus restoration is handled by the effect's cleanup below, which knows
  // what was focused before the dialog opened.
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    dialogRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab") return;

      // Keep Tab inside the dialog.
      const focusable = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [],
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    // Stop the page behind the overlay from scrolling.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [isOpen, close]);

  return (
    <>
      <button
        {...props}
        className={className}
        // Spread sits above so a caller-supplied handler composes with opening
        // the dialog instead of silently replacing it.
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) setIsOpen(true);
        }}
        ref={triggerRef}
        type={props.type ?? "button"}
      >
        {children}
      </button>

      {/* Only ever reached after a click, so `document` is guaranteed here. */}
      {isOpen
        ? createPortal(
            /* Rendered into <body> so the overlay can't be clipped or
             * re-positioned by a transformed ancestor — these triggers sit
             * inside table cells and animated cards. */
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-ink-black/50 p-4"
              onClick={(event) => {
                if (event.target === event.currentTarget) close();
              }}
            >
              <div
                aria-describedby={descriptionId}
                aria-labelledby={headingId}
                aria-modal="true"
                className="w-full max-w-sm"
                ref={dialogRef}
                role="dialog"
              >
                <div className="brutalist-border brutalist-shadow bg-paper-white p-6">
                  <h2
                    className="mb-2 font-display text-headline-sm text-ink-black"
                    id={headingId}
                  >
                    {title}
                  </h2>
                  <p className="mb-6 text-body-md text-on-surface-variant" id={descriptionId}>
                    {actionText}
                  </p>

                  <div className="flex justify-end gap-4">
                    <button
                      className="font-code text-sm text-secondary transition-colors hover:text-ink-black"
                      onClick={close}
                      type="button"
                    >
                      Cancel
                    </button>
                    <button
                      className="brutalist-shadow bg-primary px-4 py-2 font-display text-button text-on-primary transition-transform active:translate-y-1 active:shadow-none"
                      onClick={close}
                      type="button"
                    >
                      Confirm
                    </button>
                  </div>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
