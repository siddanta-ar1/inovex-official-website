"use client";

import { motion } from "framer-motion";

const INTEGRATIONS = [
  { name: "Slack", icon: "/demo/placeholder-logo-1.png" },
  { name: "GitHub", icon: "/demo/placeholder-logo-2.png" },
  { name: "Zendesk", icon: "/demo/placeholder-logo-3.png" },
  { name: "Salesforce", icon: "/demo/placeholder-logo-4.png" },
  { name: "Stripe", icon: "/demo/placeholder-logo-5.png" },
  { name: "Jira", icon: "/demo/placeholder-logo-6.png" },
];

export function IntegrationsSection() {
  return (
    <section className="w-full bg-surface/60 dark:bg-surface/40 backdrop-blur-3xl py-24 md:py-40 border-b border-card-border/50 overflow-hidden">
      <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h2 className="font-display text-[32px] md:text-[44px] font-bold text-ink-black tracking-tight leading-[1.1] mb-6">
              Plays well with others
            </h2>
            <p className="text-body-lg text-on-surface-variant font-medium mb-8">
              Connect Inovex to your favorite tools with one-click integrations, or build your own with our robust API and webhooks. The possibilities are endless.
            </p>
            <a href="/integrations" className="inline-flex items-center justify-center gap-2 font-display text-button text-primary transition-all duration-300 hover:text-primary-container hover:translate-x-1">
              Explore all integrations &rarr;
            </a>
          </div>
          <div className="w-full md:w-1/2 relative h-[400px]">
            {INTEGRATIONS.map((integration, i) => {
              const xPos = [10, 80, 50, 20, 70, 40][i];
              const yPos = [10, 20, 50, 80, 70, 40][i];
              return (
                <motion.div
                  key={integration.name}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1, type: "spring" }}
                  className="absolute w-20 h-20 bg-white dark:bg-[#1C1C21] rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-card-border flex items-center justify-center p-4 hover:scale-110 hover:-translate-y-2 transition-transform duration-300"
                  style={{ top: `${yPos}%`, left: `${xPos}%` }}
                >
                  <div className="text-xs font-bold text-on-surface-variant">{integration.name}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
