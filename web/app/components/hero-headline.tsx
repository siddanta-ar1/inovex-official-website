"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WORDS = ["Youth", "Innovators", "Founders", "Hackers", "Visionaries"];

export function HeroHeadline() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % WORDS.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <h1 className="font-display text-headline-lg-mobile md:text-display text-ink-black leading-tight mb-6">
      Empowering <br />
      <div className="flex flex-wrap items-end gap-x-4 mt-2">
        <span className="text-primary relative inline-block">
          <AnimatePresence mode="popLayout">
            <motion.span
              key={WORDS[index]}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="inline-block whitespace-nowrap"
            >
              {WORDS[index]}
              <span className="absolute bottom-[10%] left-[-2%] w-[104%] h-[30%] bg-primary/20 -z-10 transform -skew-x-12"></span>
            </motion.span>
          </AnimatePresence>
        </span>
        <span className="inline-block">Through Technology</span>
      </div>
    </h1>
  );
}
