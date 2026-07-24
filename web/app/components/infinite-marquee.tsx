"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface InfiniteMarqueeProps {
  children: ReactNode;
  speed?: number; // Speed in seconds per full cycle
}

export function InfiniteMarquee({ children, speed = 20 }: InfiniteMarqueeProps) {
  return (
    <div className="relative flex overflow-hidden w-full whitespace-nowrap bg-transparent mask-image-gradient">
      <motion.div
        className="flex w-max shrink-0 items-center gap-12 px-6"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: speed,
        }}
      >
        {children}
        {children}
      </motion.div>
    </div>
  );
}
