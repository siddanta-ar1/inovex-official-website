"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const WORDS = ["Youth", "Innovators", "Founders", "Hackers", "Visionaries"];

export function HeroHeadline() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // An indefinitely cycling word is auto-updating content; hold it still
    // for reduced-motion users rather than swapping every 2.5s forever.
    if (reduceMotion) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % WORDS.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [reduceMotion]);

  return (
    <h1 className="mb-6 font-display text-headline-lg-mobile leading-tight text-ink-black md:text-display">
      {/*
       * `span`, not `div` — <h1> only accepts phrasing content, and a block
       * child made the heading invalid HTML.
       *
       * aria-live is deliberately absent and the whole rotator is hidden from
       * assistive tech in favour of one stable accessible name below, so the
       * heading isn't re-announced every 2.5 seconds.
       */}
      <span aria-hidden className="block">
        Empowering <br />
        {/* justify-center: the hero is a centred column now, and without this
          * the second line stayed left-aligned under a centred first line. */}
        <span className="mt-2 flex flex-wrap items-end justify-center gap-x-4">
          <span className="relative inline-block text-primary">
            <AnimatePresence mode="popLayout">
              <motion.span
                key={WORDS[index]}
                initial={reduceMotion ? false : { y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { y: -30, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="relative inline-block whitespace-nowrap"
              >
                {WORDS[index]}
                {/* `relative` on the parent above pins this highlight to the
                  * word itself. Without it the containing block flipped
                  * between the word and the outer wrapper depending on
                  * whether framer-motion had a transform applied, so the bar
                  * shifted mid-transition. */}
                {/* Squared off — the marker-pen slant this used to carry was
                  * the last of the hand-drawn brutalist detailing. The
                  * highlight stays, as a plain tint block.
                  *
                  * The retired class is deliberately not named here: Tailwind's
                  * scanner is plain text and does not know what a comment is,
                  * so writing it out kept generating the utility for a class
                  * nothing used. */}
                <span className="absolute bottom-[10%] left-[-2%] -z-10 h-[30%] w-[104%] bg-primary/20" />
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="inline-block">Through Technology</span>
        </span>
      </span>
      <span className="sr-only">Empowering Youth Through Technology</span>
    </h1>
  );
}
