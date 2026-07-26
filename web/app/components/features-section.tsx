"use client";

import { CodeIcon, ServerIcon, ShieldIcon, PsychologyIcon, ChipIcon } from "./icons";
import { motion } from "framer-motion";

const CARDS = [
  {
    title: "Customize",
    subtitle: "Designed to fit your brand",
    body: "Out-of-the-box themes, branding options, and powerful customization tools, so your community feels like home.",
    features: [
      "Create a searchable public knowledge base",
      "Customize look and feel",
      "Organize members with groups and roles",
    ],
    icon: CodeIcon,
    color: "bg-[#e6f7fe] text-[#00AEEF]",
  },
  {
    title: "Connect",
    subtitle: "Every way to connect",
    body: "Connect with your community using open discussions, chat, private messages, or straight from email—all in one place.",
    features: [
      "Get the conversation started with topics",
      "Built-in real-time chat",
      "Private messaging and DMs",
    ],
    icon: ServerIcon,
    color: "bg-[#fff0eb] text-[#F15D22]",
  },
  {
    title: "Manage",
    subtitle: "Easy to manage",
    body: "From a variety of moderation tools to settings for every feature we give you the flexibility to be as hands on or off as you want to be.",
    features: [
      "Protect your community with built-in moderation tools",
      "AI-assisted community management features",
      "Monitor community health with our admin dashboard",
    ],
    icon: ShieldIcon,
    color: "bg-[#e6f7ed] text-[#00A94F]",
  },
  {
    title: "Grow",
    subtitle: "From startups to global enterprises",
    body: "Scale your community without sacrificing flexibility or control. Whether you're just starting out or already serving millions.",
    features: [
      "SSO and social logins",
      "Gamification features",
      "SEO optimized for Google",
    ],
    icon: PsychologyIcon,
    color: "bg-[#fbe9ea] text-[#D0232B]",
  },
  {
    title: "Themes & Plugins",
    subtitle: "Extend your community",
    body: "Extend your community with official and community-built themes and plugins.",
    features: [
      "Install ready-made themes and plugins yourself",
      "Build custom themes and plugins on our flexible platform",
      "Collaborate with our Professional Services team",
    ],
    icon: ChipIcon,
    color: "bg-[#ece5f6] text-[#6740A5]",
  }
];

export function FeaturesSection() {
  return (
    <section className="w-full bg-surface-container-low/60 dark:bg-surface-container-low/40 backdrop-blur-3xl py-24 md:py-40">
      <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <h2 className="font-display text-[32px] md:text-[44px] font-bold text-ink-black tracking-tight leading-[1.1] mb-6">
            Building blocks for a <br className="hidden md:block" />
            complete community platform
          </h2>
          <p className="text-[20px] text-on-surface-variant font-medium">
            Hundreds of features to build, manage, and grow a healthy community.
          </p>
        </div>

        {/*
          Six columns, not three. Five cards over a 3-column grid put cards 1-3
          on row one and card 4 alone on row two, leaving two dead cells beside
          it, with card 5 then centred at 2/3 width below — a ragged block with
          a hole in it.

          On a 6-column track the first three cards take 2 columns each and the
          last two take 3 each, so both rows fill completely and the row of
          three still reads as the wider row.
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {CARDS.map((card, i) => {
            const Icon = card.icon;
            /* Cards 4 and 5 share the second row. */
            const isSecondRow = i >= 3;
            const isLast = i === CARDS.length - 1;

            return (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
                key={card.title}
                className={`group bg-white dark:bg-[#1C1C21] p-10 rounded-3xl border border-card-border/50 shadow-[0_8px_30px_rgb(0,0,0,0.06)] flex flex-col transition-all duration-500 hover:shadow-[0_20px_60px_rgb(0,0,0,0.12)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] dark:hover:shadow-[0_20px_60px_rgb(0,0,0,0.4)] hover:-translate-y-2 ${isLast ? 'md:col-span-2' : ''} ${isSecondRow ? 'lg:col-span-3' : 'lg:col-span-2'}`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-8 transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-3 ${card.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="font-display font-bold uppercase tracking-wider text-sm text-outline mb-2">
                  {card.title}
                </div>
                <h3 className="font-display text-[24px] font-bold text-ink-black mb-4 leading-tight">
                  {card.subtitle}
                </h3>
                <p className="text-body-lg text-on-surface-variant mb-8 flex-1">
                  {card.body}
                </p>
                <ul className="space-y-4">
                  {card.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3">
                       <span className="mt-1 text-[#00A94F]">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
                       </span>
                       <span className="text-[15px] font-medium text-ink-black leading-snug">
                         {feature}
                       </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
