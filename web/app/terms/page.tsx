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
  title: "Terms of Service — Inovex",
  description:
    "Terms of Service for Inovex Innovation Hub.",
  openGraph: { title: "Terms of Service — Inovex", description: "Terms of Service for Inovex Innovation Hub." },
};

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="grid-pattern flex-grow py-section-gap">
        <FadeIn>
          <div className="mx-auto w-full max-w-4xl px-margin-mobile md:px-margin-desktop">
            <article className="brutalist-border brutalist-shadow bg-paper-white p-8 md:p-12">
              <span className="bg-primary-fixed text-on-primary-fixed-variant font-code text-xs px-2 py-1 rounded-sm mb-6 inline-block">LEGAL</span>
              <h1 className="mb-8 font-display text-headline-lg-mobile text-ink-black md:text-headline-lg">Terms of Service</h1>
              
              <div className="space-y-6 text-on-surface-variant prose prose-p:text-body-md prose-h2:font-display prose-h2:text-headline-sm prose-h2:text-ink-black prose-h2:mt-10 prose-h2:mb-4">
                <p>
                  Last updated: <time dateTime={LAST_UPDATED}>{LAST_UPDATED_LABEL}</time>
                </p>
                
                <p>Please read these Terms of Service completely before using our platform. By accessing or using Inovex Innovation Hub, you agree to be bound by these Terms.</p>
                
                <h2>1. Acceptance of Terms</h2>
                <p>By accessing this website, you are agreeing to be bound by these website Terms and Conditions of Use, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.</p>
                
                <h2>2. User Conduct</h2>
                <p>You agree to use our platform and participate in our community only for lawful purposes. Harassment, abusive behavior, and discriminatory actions are strictly prohibited within the Inovex community spaces.</p>
                
                <h2>3. Intellectual Property</h2>
                <p>The content, organization, graphics, design, compilation, and other matters related to the Site are protected under applicable copyrights and trademarks. Your copying, redistribution, use or publication of any such matters or any part of the Site is strictly prohibited unless given express written consent.</p>
                
                <h2>4. Limitations of Liability</h2>
                <p>In no event shall Inovex Innovation Hub or its partners be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on our platform.</p>
                
                <h2>5. Governing Law</h2>
                <p>Any claim relating to Inovex Innovation Hub shall be governed by the laws of the jurisdiction in which the Hub is registered without regard to its conflict of law provisions.</p>

                <h2>6. Contact Us</h2>
                <p>If you have any questions about these Terms, or need to report conduct that violates them, reach us at <a href={CONTACT_MAILTO} className="text-primary hover:underline">{CONTACT_EMAIL}</a>.</p>
              </div>
            </article>
          </div>
        </FadeIn>
      </main>
      <SiteFooter />
    </>
  );
}
