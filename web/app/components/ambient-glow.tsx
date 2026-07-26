"use client";

import { motion, useReducedMotion } from "framer-motion";

export function AmbientGlow() {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return null;

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-50 mix-blend-multiply dark:mix-blend-screen opacity-70 dark:opacity-30">
      <motion.div
        animate={{
          x: ["0%", "20%", "-20%", "0%"],
          y: ["0%", "20%", "-10%", "0%"],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vh] bg-primary/20 blur-[120px] rounded-full"
      />
      <motion.div
        animate={{
          x: ["0%", "-30%", "20%", "0%"],
          y: ["0%", "-10%", "30%", "0%"],
          scale: [1, 0.8, 1.3, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] right-[-10%] w-[40vw] h-[60vh] bg-[#6740A5]/15 blur-[140px] rounded-full"
      />
      <motion.div
        animate={{
          x: ["0%", "15%", "-25%", "0%"],
          y: ["0%", "-20%", "15%", "0%"],
          scale: [1, 1.1, 0.8, 1],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-10%] left-[20%] w-[60vw] h-[40vh] bg-[#00A94F]/15 blur-[140px] rounded-full"
      />
    </div>
  );
}
