"use client";

import { useState } from "react";
import { FadeIn } from "./fade-in";

interface ActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  actionText?: string;
  title?: string;
}

export function ActionButton({ 
  children, 
  className,
  actionText = "Are you sure you want to perform this action?",
  title = "Confirm Action",
  ...props
}: ActionButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button className={className} onClick={() => setIsOpen(true)} {...props}>
        {children}
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-black/50 p-4">
          <div className="w-full max-w-sm animate-[fadeInUp_0.2s_ease-out]">
            <div className="brutalist-border brutalist-shadow bg-paper-white p-6">
              <h3 className="mb-2 font-display text-headline-sm text-ink-black">{title}</h3>
              <p className="mb-6 font-body-md text-on-surface-variant">{actionText}</p>
              
              <div className="flex justify-end gap-4">
                <button 
                  className="font-code text-sm text-secondary hover:text-ink-black transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Cancel
                </button>
                <button 
                  className="bg-primary px-4 py-2 font-display text-button text-on-primary brutalist-shadow transition-transform active:translate-y-1 active:shadow-none"
                  onClick={() => setIsOpen(false)}
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
