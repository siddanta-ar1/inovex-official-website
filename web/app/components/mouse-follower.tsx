"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export function MouseFollower() {
  const reduceMotion = useReducedMotion();

  // Motion values are written outside React's render cycle. The previous
  // version called setState on every mousemove, re-rendering the component
  // at pointer sample rate (often 120Hz+).
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  const [isHoveringTarget, setIsHoveringTarget] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;

    const updateMousePosition = (event: MouseEvent) => {
      x.set(event.clientX - 8);
      y.set(event.clientY - 8);

      const target = event.target as HTMLElement | null;
      // Only a state write when the answer actually changes.
      setIsHoveringTarget(
        Boolean(target?.closest('button, a, input, select, textarea, [role="button"]')),
      );
    };

    window.addEventListener("mousemove", updateMousePosition, { passive: true });
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, [reduceMotion, x, y]);

  // A trailing cursor is pure decoration; don't render it at all when the
  // user has asked for less motion.
  if (reduceMotion) return null;

  return (
    <motion.div
      animate={{
        scale: isHoveringTarget ? 2.5 : 1,
        opacity: isHoveringTarget ? 0.5 : 1,
      }}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden size-4 rounded-full bg-primary mix-blend-difference md:block"
      style={{ x: springX, y: springY }}
      transition={{ duration: 0.2 }}
    />
  );
}
