import type { Metadata } from "next";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { FadeIn } from "../components/fade-in";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "../lib/site-data";

/*
 * Fixed, not `new Date()`. This page is statically prerendered, so a live date
 * rendered the build timestamp — every unrelated deploy silently restamped the
 * policy as freshly updated. Bump these by hand when the text actually changes.
 */
const LAST_UPDATED = "2026-07-26";
const LAST_UPDATED_LABEL = "July 26, 2026";

export const metadata: Metadata = {
  title: "Privacy Policy — Inovex",
  description:
    "Privacy policy for Inovex Innovation Hub.",
  openGraph: { title: "Privacy Policy — Inovex", description: "Privacy policy for Inovex Innovation Hub." },
};

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="grid-pattern flex-grow py-section-gap">
        <FadeIn>
          <div className="mx-auto w-full max-w-4xl px-margin-mobile md:px-margin-desktop">
            <article className="brutalist-border brutalist-shadow bg-paper-white p-8 md:p-12">
              <span className="bg-primary-fixed text-on-primary-fixed-variant font-code text-xs px-2 py-1 rounded-sm mb-6 inline-block">LEGAL</span>
              <h1 className="mb-8 font-display text-headline-lg-mobile text-ink-black md:text-headline-lg">Privacy Policy</h1>
              
              <div className="space-y-6 text-on-surface-variant prose prose-p:text-body-md prose-h2:font-display prose-h2:text-headline-sm prose-h2:text-ink-black prose-h2:mt-10 prose-h2:mb-4">
                <p>
                  Last updated: <time dateTime={LAST_UPDATED}>{LAST_UPDATED_LABEL}</time>
                </p>
                
                <p>At Inovex Innovation Hub, we take your privacy seriously. This policy describes what personal information we collect and how we use it.</p>
                
                <h2>1. Information We Collect</h2>
                <p>We may collect personal information such as your name, email address, and demographic data when you register for events, join our community, or sign up for our newsletter. We also collect anonymous usage data to help us improve our platform.</p>
                
                <h2>2. How We Use Information</h2>
                <p>Your information is used to provide you with the services you requested, communicate updates about events, improve our offerings, and foster our community. We do not sell or share your personal information with third parties for marketing purposes.</p>
                
                <h2>3. Data Security</h2>
                <p>We implement standard security measures to maintain the safety of your personal information. However, no transmission over the internet or electronic storage method is 100% secure.</p>
                
                <h2>4. Your Rights</h2>
                <p>You have the right to access, correct, or request deletion of your personal data at any time. Contact us at <a href={CONTACT_MAILTO} className="text-primary hover:underline">{CONTACT_EMAIL}</a> for assistance.</p>
                
                <h2>5. Changes to This Policy</h2>
                <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.</p>
              </div>
            </article>
          </div>
        </FadeIn>
      </main>
      <SiteFooter />
    </>
  );
}
