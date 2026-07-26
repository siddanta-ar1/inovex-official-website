"use client";

import Link from "next/link";
import { LogoImage } from "./media";
import { AnimatedCounter } from "./animated-counter";
import { ArrowRightIcon, ShieldIcon, CodeIcon, ChipIcon, PsychologyIcon } from "./icons";
import { FUNDING_SECURED, IMPACT_STATS, PARTNERS } from "../lib/site-data";

const ENTERPRISE_FEATURES = [
  {
    icon: ShieldIcon,
    title: "Dedicated infrastructure and SLA guarantees",
  },
  {
    icon: CodeIcon,
    title: "SSO, SAML, and enterprise authentication",
  },
  {
    icon: ChipIcon,
    title: "Custom development and integrations to create a branded experience",
  },
  {
    icon: PsychologyIcon,
    title: "White-glove onboarding and guidance from people who know code",
  },
];

export function EnterpriseSection() {
  return (
    <section className="w-full bg-[#111111]/80 dark:bg-background/60 backdrop-blur-3xl text-white py-24 md:py-40">
      <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <div className="mb-16">
          <span className="font-display text-[#B5C4FF] font-bold tracking-widest uppercase text-sm mb-4 block">
            Discourse Enterprise
          </span>
          <h2 className="font-display text-[32px] md:text-[56px] font-bold leading-tight tracking-tight">
            Enterprise-grade infrastructure <br className="hidden md:block" />
            <span className="text-[#94A3B8]">for mission-critical communities</span>
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          <div className="w-full lg:w-5/12 flex flex-col justify-between">
            <div>
              <p className="text-[20px] text-[#CBD5E1] font-medium leading-[1.6] mb-12">
                Tailor your community to fit your organization&apos;s needs with advanced customization and integration. Our Professional Services team helps you get the most out of your community from day one.
              </p>

              <ul className="space-y-6">
                {ENTERPRISE_FEATURES.map((feature, i) => {
                  const Icon = feature.icon;
                  return (
                    <li key={i} className="flex items-start gap-4">
                      <span className="mt-1 text-[#00AEEF]">
                        <Icon className="w-6 h-6" />
                      </span>
                      <span className="text-[17px] font-medium text-white">
                        {feature.title}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-16">
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00AEEF] px-8 py-4 font-display text-[17px] font-bold text-white transition-all duration-500 hover:-translate-y-1 hover:bg-[#008fcc] shadow-[var(--shadow-primary)] hover:shadow-[var(--shadow-primary-hover)] active:scale-[0.98]"
              >
                Learn about Enterprise <ArrowRightIcon className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/*
            This panel was four empty boxes labelled "Client A" through
            "Client D" — the single largest dead area on the page, and one that
            advertised placeholder content to anyone who reached it.

            The real partners are already in site-data.ts with their artwork
            and intrinsic dimensions, so the panel now shows them. A plain grid
            rather than an aspect-locked square: the old aspect-square /
            aspect-video / aspect-square chain forced a fixed shape at every
            breakpoint and left whatever space the four boxes did not fill
            simply empty. Letting the grid size itself means no dead band.
          */}
          <div className="w-full lg:w-7/12">
            <ul className="grid grid-cols-2 gap-4 rounded-3xl border border-[#334155] bg-[#1C1C21] p-6 shadow-2xl sm:grid-cols-3">
              {PARTNERS.map((partner) => (
                <li
                  className="flex aspect-video items-center justify-center rounded-xl border border-[#475569] bg-[#2D2D35] p-4"
                  key={partner.name}
                >
                  {partner.logo ? (
                    /* LogoImage, not Media: flat art wants object-contain, its
                     * real intrinsic dimensions, and no blur placeholder — a
                     * blurred smear behind a logo reads as a rendering fault
                     * rather than a loading state. */
                    <LogoImage
                      alt={partner.name}
                      className="max-h-12 opacity-80"
                      height={partner.height ?? 64}
                      src={partner.logo}
                      width={partner.width ?? 160}
                    />
                  ) : (
                    <span className="text-center font-display text-sm font-bold text-[#94A3B8]">
                      {partner.name}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/*
          The numbers used to be a standalone full-width band further down the
          page, which gave them the weight of a section in their own right. In
          the reference they sit inside this block, as supporting evidence for
          the claim above rather than as a claim of their own — so they move
          here, on a rule under the two columns.

          These are the real figures from site-data.ts (IMPACT_STATS and
          FUNDING_SECURED), which is also the single source /about and the rest
          of the site read from. The band they replaced showed platform metrics
          that were not Inovex's.
        */}
        <div className="mt-20 grid grid-cols-2 gap-10 border-t border-[#334155] pt-14 lg:grid-cols-4">
          {IMPACT_STATS.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-[clamp(36px,6vw,56px)] font-black leading-none tracking-tighter text-white">
                <AnimatedCounter value={stat.value} />
                <span className="text-[#00AEEF]">{stat.suffix}</span>
              </div>
              <div className="mt-3 text-[17px] font-medium text-[#CBD5E1]">
                {stat.label}
              </div>
            </div>
          ))}
          <div>
            <div className="font-display text-[clamp(36px,6vw,56px)] font-black leading-none tracking-tighter text-white">
              {FUNDING_SECURED}
            </div>
            <div className="mt-3 text-[17px] font-medium text-[#CBD5E1]">
              Funding Secured
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
