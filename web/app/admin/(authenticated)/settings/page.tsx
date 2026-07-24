import type { Metadata } from "next";
import { FadeIn } from "../../../components/fade-in";
import { TerminalIcon } from "../../../components/icons";
import { ActionButton } from "../../../components/action-button";

export const metadata: Metadata = {
  title: "Admin Settings — Inovex",
};

export default function AdminSettingsPage() {
  return (
    <FadeIn delay={0.1}>
      <main id="main" className="flex grow flex-col p-4 md:p-8">
        <header className="mb-8">
          <h1 className="mb-2 flex items-center gap-2 font-display text-headline-md text-ink-black">
            <TerminalIcon className="size-6 text-primary" /> System Settings
          </h1>
          <p className="text-body-md text-on-surface-variant">
            Global configurations for the Inovex hub.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-gutter lg:grid-cols-2">
          <section className="brutalist-border bg-paper-white p-6 md:p-8">
            <h3 className="mb-6 font-display text-headline-sm text-ink-black">
              General Configuration
            </h3>
            <form className="space-y-6">
              <div>
                <label className="mb-1 block font-code text-sm text-secondary" htmlFor="site-name">
                  Site Name
                </label>
                <input
                  className="input-line w-full py-2 font-code"
                  defaultValue="Inovex Official Website"
                  id="site-name"
                  type="text"
                />
              </div>
              <div>
                <label className="mb-1 block font-code text-sm text-secondary" htmlFor="contact-email">
                  Contact Email
                </label>
                <input
                  className="input-line w-full py-2 font-code"
                  defaultValue="admin@inovex.com"
                  id="contact-email"
                  type="email"
                />
              </div>
              <ActionButton
                className="brutalist-shadow bg-primary px-6 py-3 font-display text-button text-on-primary transition-transform active:translate-y-1 active:shadow-none"
                type="button"
                title="Save Changes"
                actionText="Are you sure you want to save these system configuration changes?"
              >
                Save Changes
              </ActionButton>
            </form>
          </section>

          <section className="brutalist-border bg-paper-white p-6 md:p-8">
            <h3 className="mb-6 font-display text-headline-sm text-ink-black">
              Maintenance Mode
            </h3>
            <p className="mb-6 text-body-md text-on-surface-variant">
              Toggle maintenance mode to restrict access to the public site. Only authenticated administrators will be able to view the frontend.
            </p>
            
            <div className="flex items-center gap-4">
              <ActionButton 
                className="brutalist-border bg-ink-black px-6 py-3 font-display text-button text-paper-white"
                title="Maintenance Mode"
                actionText="Are you sure you want to toggle maintenance mode? The public site will be unavailable."
              >
                Enable Maintenance Mode
              </ActionButton>
              <span className="bg-surface-container px-3 py-1 font-code text-sm text-on-surface">
                Currently: Disabled
              </span>
            </div>
          </section>
        </div>
      </main>
    </FadeIn>
  );
}
