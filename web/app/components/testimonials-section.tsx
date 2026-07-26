"use client";

import { motion } from "framer-motion";

const TESTIMONIALS = [
  {
    quote: "Inovex provided the exact ecosystem I needed to scale my MVP. The mentorship was invaluable, and the community is unmatched.",
    name: "Sarah Jenkins",
    role: "Startup Founder",
    initials: "SJ",
    color: "bg-[#00AEEF]",
  },
  {
    quote: "We have never experienced software so reliable. The enterprise controls gave our IT team the peace of mind they demanded.",
    name: "Marcus Cole",
    role: "CTO, TechCorp",
    initials: "MC",
    color: "bg-[#F15D22]",
  },
  {
    quote: "Switching to Inovex completely revitalized our user base. Engagement is up 300% and moderation takes a fraction of the time.",
    name: "Elena Rodriguez",
    role: "Community Manager",
    initials: "ER",
    color: "bg-[#00A94F]",
  },
];

export function TestimonialsSection() {
  return (
    <section className="w-full bg-surface-container-low/60 dark:bg-surface-container-low/40 backdrop-blur-3xl py-24 md:py-40">
      <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="font-display text-[32px] md:text-[44px] font-bold text-ink-black tracking-tight leading-[1.1] mb-6">
            Loved by thousands
          </h2>
          <p className="text-body-lg text-on-surface-variant font-medium">
            Don&apos;t just take our word for it. Here&apos;s what community leaders and developers are saying about Inovex.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="bg-white dark:bg-[#1C1C21] p-8 rounded-3xl border border-card-border shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] flex flex-col justify-between"
            >
              <blockquote className="text-body-lg text-ink-black font-medium leading-relaxed mb-8">
                &quot;{t.quote}&quot;
              </blockquote>
              <div className="flex items-center gap-4">
                <span className={`flex w-12 h-12 shrink-0 items-center justify-center rounded-full ${t.color} font-display font-bold text-white text-lg shadow-[var(--shadow-primary)]`}>
                  {t.initials}
                </span>
                <div className="text-left">
                  <div className="font-display font-bold text-ink-black text-sm">{t.name}</div>
                  <div className="text-on-surface-variant text-sm font-medium">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
