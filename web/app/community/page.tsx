import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { MailtoForm } from "../components/mailto-form";
import { FadeIn } from "../components/fade-in";
import { HubIcon, ScienceIcon, BiotechIcon } from "../components/icons";

import { ogImage } from "../lib/og-image";

export const metadata: Metadata = {
  title: "Join the Movement — Inovex",
  description:
    "Register for access to Inovex lab resources, mentorship programs, and a network of innovators.",
  openGraph: { images: [ogImage("Community", "Join the hub")], title: "Join the Movement — Inovex", description: "Register for access to Inovex lab resources, mentorship programs, and a network of innovators." },
};

const BENEFITS = [
  {
    Icon: HubIcon,
    title: "Networking",
    body: "Connect with industry leaders, founders, and technical experts in our weekly community meetups.",
    bgClass: "bg-primary-fixed",
    textClass: "text-on-primary-fixed"
  },
  {
    Icon: BiotechIcon, // using BiotechIcon as proxy for emoji_objects or similar
    title: "Mentorship",
    body: "Get 1-on-1 guidance from senior engineers and researchers to accelerate your project development.",
    bgClass: "bg-tertiary-fixed",
    textClass: "text-on-tertiary-fixed"
  },
  {
    Icon: ScienceIcon,
    title: "Lab Access",
    body: "24/7 access to our hardware labs, high-performance compute clusters, and collaborative workspaces.",
    bgClass: "bg-error-container",
    textClass: "text-on-error-container"
  },
];

export default function CommunityPage() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="grow w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 min-h-[calc(100vh-80px)] bg-surface-container-low border-x border-card-border">
        {/* Left Side: Application Form */}
        <section className="p-margin-mobile md:p-margin-desktop bg-paper-white flex flex-col justify-center border-b-2 md:border-b-0 md:border-r-2 border-ink-black relative">
          <FadeIn delay={0.1}>
            <div className="max-w-md w-full mx-auto">
              <span className="inline-block px-3 py-1 bg-ink-black text-paper-white font-code text-label-code rounded-sm mb-6">
                #APPLICATION
              </span>
              <h1 className="mb-2 font-display text-headline-lg-mobile md:text-display text-ink-black">
                Join the Hub
              </h1>
              <p className="text-body-lg text-on-surface-variant mb-10">
                We&rsquo;re looking for driven individuals to build the next generation of tech solutions. Apply now to get access to our resources.
              </p>

              {/* Composes a mailto from the fields — see mailto-form.tsx. */}
              <MailtoForm className="space-y-6" subject="Community application">
                <div>
                  <label className="block font-code text-label-code text-ink-black mb-2" htmlFor="fullName">
                    FULL_NAME
                  </label>
                  <input
                    className="w-full bg-transparent border-0 border-b-2 border-outline focus:border-ink-black focus:ring-0 px-0 py-2 transition-colors font-code text-body-md text-ink-black placeholder-outline"
                    id="fullName"
                    name="fullName"
                    placeholder="Jane Doe"
                    required
                    type="text"
                  />
                </div>
                <div>
                  <label className="block font-code text-label-code text-ink-black mb-2" htmlFor="email">
                    EMAIL_ADDRESS
                  </label>
                  <input
                    className="w-full bg-transparent border-0 border-b-2 border-outline focus:border-ink-black focus:ring-0 px-0 py-2 transition-colors font-code text-body-md text-ink-black placeholder-outline"
                    id="email"
                    name="email"
                    placeholder="jane@example.com"
                    required
                    type="email"
                  />
                </div>
                <div>
                  <label className="block font-code text-label-code text-ink-black mb-2" htmlFor="skillset">
                    PRIMARY_SKILLSET
                  </label>
                  <select
                    className="w-full bg-transparent border-0 border-b-2 border-outline focus:border-ink-black focus:ring-0 px-0 py-2 transition-colors font-code text-body-md text-ink-black"
                    id="skillset"
                    name="skillset"
                    required
                  >
                    <option value="">Select Domain</option>
                    <option value="web">Web Development</option>
                    <option value="ai">AI / Machine Learning</option>
                    <option value="cyber">Cybersecurity</option>
                    <option value="hw">Hardware / Robotics</option>
                  </select>
                </div>
                <div>
                  <label className="block font-code text-label-code text-ink-black mb-2" htmlFor="reason">
                    STATEMENT_OF_INTENT
                  </label>
                  <textarea
                    className="w-full bg-transparent border-2 border-outline focus:border-ink-black focus:ring-0 p-3 transition-colors text-body-md text-ink-black resize-none"
                    id="reason"
                    name="reason"
                    placeholder="Why do you want to join?"
                    required
                    rows={4}
                  ></textarea>
                </div>
                <button
                  className="w-full bg-primary text-paper-white font-display text-button py-4 px-6 rounded-sm relative overflow-hidden group hover:bg-primary-container hover:shadow-[var(--shadow-2)] transition-all active:translate-y-0.5 active:shadow-[var(--shadow-1)]"
                  type="submit"
                >
                  <span className="relative z-10">Submit Application</span>
                  <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[linear-gradient(to_right,transparent_0%,rgba(255,255,255,0.3)_50%,transparent_100%)] rotate-[30deg] animate-[shimmer_3s_infinite_linear]"></div>
                </button>
              </MailtoForm>
            </div>
          </FadeIn>
        </section>

        {/* Right Side: Member Benefits & Imagery */}
        <section className="p-margin-mobile md:p-margin-desktop bg-surface-warm flex flex-col justify-between relative overflow-hidden">
          {/* Decorative background pattern (CSS driven) */}
          <div
            className="absolute inset-0 opacity-[0.05] pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(var(--color-ink-black) 1px, transparent 1px)",
              backgroundSize: "24px 24px"
            }}
          ></div>
          <FadeIn delay={0.2} className="z-10 h-full flex flex-col justify-between">
            <div>
              <h2 className="font-display text-headline-lg text-ink-black mb-8 border-l-4 border-tertiary pl-4">
                Member Benefits
              </h2>
              <div className="space-y-6">
                {BENEFITS.map((benefit, i) => (
                  <div key={i} className="card-quiet flex items-start gap-4 p-6 bg-paper-white">
                    <div className={`w-12 h-12 ${benefit.bgClass} flex items-center justify-center border border-card-border rounded-sm shrink-0`}>
                      <benefit.Icon className={`size-6 ${benefit.textClass}`} />
                    </div>
                    <div>
                      <h3 className="font-display text-headline-md text-ink-black text-lg mb-1">
                        {benefit.title}
                      </h3>
                      <p className="text-on-surface-variant">
                        {benefit.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 h-48 w-full border border-card-border bg-surface-variant relative overflow-hidden group">
              <Image
                alt="A modern, high-contrast photograph of a collaborative technology workshop space."
                className="size-full object-cover colorful-image"
                sizes="(min-width: 768px) 50vw, 100vw"
                src="/community-lab.jpg"
                height={286}
                width={512}
              />
              <div className="absolute bottom-2 left-2 bg-ink-black text-paper-white px-2 py-1 font-code text-xs">
                IMG_REF_01_LAB
              </div>
            </div>
          </FadeIn>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
