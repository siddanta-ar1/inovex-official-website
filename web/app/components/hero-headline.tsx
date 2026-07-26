"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const WORDS = ["tech companies", "developers", "innovators", "creators", "startups"];

export function HeroHeadline() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % WORDS.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [reduceMotion]);

  return (
    <h1 className="mb-6 font-display text-[44px] md:text-[84px] font-black leading-[1.1] text-ink-black tracking-[-0.04em]">
      <span aria-hidden className="block">
        Where <br className="md:hidden" />
        {/*
          The gradient belongs on the element that holds the text, not on this
          wrapper. text-gradient-primary paints a background and clips it to the
          glyphs, so the painted background and the glyphs have to be the same
          box. It used to sit here while the word lived in the motion.span
          below — and because that child carried `position: relative`, it
          painted in a later stacking layer than this element's clipped
          background. The inherited `color: transparent` still applied, so the
          word rendered as transparent text with nothing showing through.

          `relative` stays here, and only here: AnimatePresence's popLayout mode
          positions the *outgoing* word absolutely during a swap, and it needs a
          positioned ancestor to resolve against.
        */}
        <span className="relative inline-block mx-2 md:mx-4">
          {/*
            initial={false} so the first word renders already visible.
            Previously every render — including the server's — emitted
            opacity:0 and relied on framer to animate it up. Any hitch in that
            (hydration not running, the animation never starting) left the
            headline permanently reading "Where build communities", which is
            exactly what was happening. Only subsequent swaps animate now, so
            the most important text on the page is legible without JavaScript.
          */}
          <AnimatePresence initial={false} mode="popLayout">
            <motion.span
              key={WORDS[index]}
              initial={reduceMotion ? false : { y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { y: -30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="text-gradient-primary inline-block whitespace-nowrap"
            >
              {WORDS[index]}
            </motion.span>
          </AnimatePresence>
        </span>
        <br /> build communities
      </span>
      <span className="sr-only">Where tech companies build communities</span>
    </h1>
  );
}
