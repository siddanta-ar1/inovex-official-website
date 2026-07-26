import Link from "next/link";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { HeroHeadline } from "./components/hero-headline";
import { HeroBackground } from "./components/hero-background";
import { ProductPreview } from "./components/product-preview";
import { EnterpriseSection } from "./components/enterprise-section";
import { FeaturesSection } from "./components/features-section";
import { ShowcaseGallery } from "./components/showcase-gallery";
import { IntegrationsSection } from "./components/integrations-section";
import { TestimonialsSection } from "./components/testimonials-section";
import { LogoImage } from "./components/media";
import {
  ArrowRightIcon,
  CodeIcon,
  ShieldIcon
} from "./components/icons";
import {
  PARTNERS,
  enquiryMailto,
} from "./lib/site-data";

const CONTAINER = "mx-auto w-full max-w-7xl px-margin-mobile md:px-margin-desktop";

const CTA_PRIMARY =
  "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 font-display text-button text-on-primary transition-all duration-500 shadow-[var(--shadow-primary)] hover:shadow-[var(--shadow-primary-hover)] hover:-translate-y-1 active:scale-[0.98]";
const CTA_SECONDARY =
  "inline-flex items-center justify-center gap-2 rounded-full border border-card-border-strong bg-white dark:bg-transparent px-8 py-4 font-display text-button text-ink-black transition-all duration-300 hover:bg-surface-container";



export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="flex-grow w-full overflow-hidden">
        {/* ── Hero ───────────────────────────────────────────────────────── */}
        {/* min-h in svh, not vh: on mobile browsers vh is measured against the
          * viewport with the URL bar collapsed, so a 90vh hero is taller than
          * what the visitor can actually see and the CTAs start below the
          * fold. svh uses the smallest possible viewport, which is the one
          * present on first paint. */}
        <section className="relative w-full min-h-[90svh] flex flex-col justify-center items-center pt-32 pb-24 md:pb-32">
          <HeroBackground />
          <div className={`${CONTAINER} relative z-10 text-center flex flex-col items-center`}>
            <HeroHeadline />
            <p className="mx-auto mt-6 max-w-2xl text-[20px] md:text-[22px] leading-[1.6] text-on-surface-variant font-medium">
              Inovex is the customizable, scalable community platform powering more than 22,000 developers that create knowledge through code.
            </p>
            <div className="mt-10 mb-16 flex flex-col justify-center gap-4 sm:flex-row">
              <Link className={CTA_PRIMARY} href="/career">
                Start your free trial <ArrowRightIcon className="w-5 h-5" />
              </Link>
              <Link className={CTA_SECONDARY} href={enquiryMailto("General enquiry")}>
                Talk to Sales
              </Link>
            </div>
            
            {/* Logos Wrapper (Matching Discourse) */}
            <div className="w-full max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-60 mix-blend-multiply dark:mix-blend-screen dark:opacity-40 grayscale transition duration-500 hover:opacity-100 hover:grayscale-0">
              {PARTNERS.slice(0, 5).map((partner) => (
                <div key={partner.name} className="flex items-center justify-center h-10">
                  {partner.logo ? (
                    /* Real intrinsic dimensions from the data. These were
                     * hardcoded 120x40 for artwork that is variously 512x512,
                     * 512x121 and 200x200 — so Next reserved a 3:1 box for a
                     * square logo and the row reflowed as each file landed. */
                    <LogoImage
                      alt={partner.name}
                      className="max-h-full"
                      height={partner.height ?? 40}
                      src={partner.logo}
                      width={partner.width ?? 120}
                    />
                  ) : (
                    <span className="font-display text-xl font-bold">{partner.name}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Product Preview ──────────────────────────────────────────────── */}
        <ProductPreview />

        {/* ── Enterprise Section ───────────────────────────────────────────── */}
        <EnterpriseSection />

        {/* The metrics band that sat here has moved into EnterpriseSection,
          * where the numbers read as evidence for the claim above them rather
          * than as a section in their own right. Its figures were also not
          * Inovex's; it now renders IMPACT_STATS and FUNDING_SECURED. */}

        {/* ── Features Section ───────────────────────────────────────────── */}
        <FeaturesSection />

        {/* ── Gallery ─────────────────────────────────────────────────────
          * Breaks up what was roughly two screens of unbroken text between the
          * features and the closing block. Mixes real photography with clearly
          * labelled demo placeholders from public/demo/. */}
        <ShowcaseGallery />

        {/* ── Community Section ──────────────────────────────────────────── */}
        <section className="w-full bg-surface-container-low/60 dark:bg-surface-container-low/40 backdrop-blur-3xl py-24 md:py-40 relative overflow-hidden">
          <div className={CONTAINER}>
            <div className="text-center mb-16 max-w-2xl mx-auto">
              <h2 className="font-display text-3xl md:text-[44px] font-bold text-ink-black tracking-tight leading-[1.1]">
                You own your <span className="block md:inline">community and your data</span>
              </h2>
              <p className="mt-6 text-[20px] text-on-surface-variant font-medium">
                Powering tech communities for 10+ years with secure infrastructure and full ownership of your data.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24 max-w-4xl mx-auto">
              {/* Open source */}
              <div className="bg-white dark:bg-[#1C1C21] p-10 rounded-3xl border border-card-border/50 shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] transition-shadow duration-500 hover:shadow-[0_20px_60px_rgb(0,0,0,0.12)] dark:hover:shadow-[0_20px_60px_rgb(0,0,0,0.4)] flex flex-col">
                <div className="w-14 h-14 rounded-[1.25rem] bg-[#e6f7fe] dark:bg-[#e6f7fe]/10 text-primary flex items-center justify-center mb-8">
                  <CodeIcon className="w-7 h-7" />
                </div>
                <h3 className="font-display text-[26px] font-bold text-ink-black mb-4">Open source at heart</h3>
                <p className="text-body-lg text-on-surface-variant font-medium mb-8 flex-1">
                  The entire Inovex codebase is freely available on GitHub. No black boxes, no vendor lock-in, no surprises. Audit it, fork it, extend it.
                </p>
                <div className="flex items-center gap-6 mt-auto">
                  <a href="https://github.com/inovex" className="font-display font-semibold text-primary hover:text-primary-container inline-flex items-center gap-2">
                    View on GitHub <ArrowRightIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Data sovereignty */}
              <div className="bg-white dark:bg-[#1C1C21] p-10 rounded-3xl border border-card-border/50 shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] transition-shadow duration-500 hover:shadow-[0_20px_60px_rgb(0,0,0,0.12)] dark:hover:shadow-[0_20px_60px_rgb(0,0,0,0.4)] flex flex-col">
                <div className="w-14 h-14 rounded-[1.25rem] bg-[#e6f7ed] dark:bg-[#e6f7ed]/10 text-[#00A94F] flex items-center justify-center mb-8">
                  <ShieldIcon className="w-7 h-7" />
                </div>
                <h3 className="font-display text-[26px] font-bold text-ink-black mb-4">Your data, your control</h3>
                <p className="text-body-lg text-on-surface-variant font-medium mb-8 flex-1">
                  Export everything, anytime. Self-host or use our managed hosting. Switch whenever you want. We&apos;ve never sold user data and never will.
                </p>
                <div className="mt-auto">
                  <Link href="/about" className="font-display font-semibold text-primary hover:text-primary-container inline-flex items-center gap-2">
                    Our approach to data sovereignty <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ── Integrations Section ─────────────────────────────────────────── */}
        <IntegrationsSection />

        {/* ── Testimonials Section ─────────────────────────────────────────── */}
        <TestimonialsSection />
      </main>

      <SiteFooter />
    </>
  );
}
