"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/* Width alone is the wrong gate: a touch laptop is wide but synthesises a
 * single mousemove per tap, which strands a circle at the tap point for the
 * rest of the session. Ask about the input device instead. */
const FINE_POINTER = "(hover: hover) and (pointer: fine)";

const INTERACTIVE = 'button, a, input, select, textarea, [role="button"]';

/* Half the 16px dot, so the circle centres on the pointer. */
const RADIUS = 8;

export function MouseFollower() {
  const reduceMotion = useReducedMotion();

  // Motion values are written outside React's render cycle. The previous
  // version called setState on every mousemove, re-rendering the component
  // at pointer sample rate (often 120Hz+).
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  const [hasFinePointer, setHasFinePointer] = useState(false);
  const [isHoveringTarget, setIsHoveringTarget] = useState(false);
  // mousemove simply stops arriving when the pointer crosses into the browser
  // chrome or another window, so without this the circle freezes mid-page and
  // reads as a second, stray cursor sitting away from the real pointer.
  const [isPointerInWindow, setIsPointerInWindow] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(FINE_POINTER);
    const sync = () => setHasFinePointer(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduceMotion || !hasFinePointer) return;

    // Mirrors of the two state values. Comparing here keeps the setState calls
    // to the transitions that actually happen rather than one per sample.
    let inWindow = false;
    let hovering = false;
    let hasPosition = false;

    const updateMousePosition = (event: MouseEvent) => {
      const nextX = event.clientX - RADIUS;
      const nextY = event.clientY - RADIUS;
      x.set(nextX);
      y.set(nextY);

      // The spring is what makes the circle trail the pointer, and trailing is
      // wrong for the first sighting and for every re-entry: it draws the
      // circle sliding across the page from a point the pointer never
      // occupied. Snap to the pointer once, then let the spring take over.
      if (!hasPosition) {
        hasPosition = true;
        springX.jump(nextX);
        springY.jump(nextY);
      }

      if (!inWindow) {
        inWindow = true;
        setIsPointerInWindow(true);
      }

      const target = event.target as HTMLElement | null;
      const nextHovering = Boolean(target?.closest(INTERACTIVE));
      if (nextHovering !== hovering) {
        hovering = nextHovering;
        setIsHoveringTarget(nextHovering);
      }
    };

    const hide = () => {
      // Re-entry is a fresh sighting — see the jump above.
      hasPosition = false;
      if (inWindow) {
        inWindow = false;
        setIsPointerInWindow(false);
      }
    };

    // A null relatedTarget on mouseout is the reliable signal that the pointer
    // left the document entirely, rather than moving between two elements.
    const handleMouseOut = (event: MouseEvent) => {
      if (!event.relatedTarget) hide();
    };

    window.addEventListener("mousemove", updateMousePosition, { passive: true });
    document.addEventListener("mouseout", handleMouseOut, { passive: true });
    // Alt-tabbing or opening devtools moves the pointer away without ever
    // crossing the document edge.
    window.addEventListener("blur", hide);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      document.removeEventListener("mouseout", handleMouseOut);
      window.removeEventListener("blur", hide);
    };
  }, [reduceMotion, hasFinePointer, x, y, springX, springY]);

  // A trailing cursor is pure decoration; don't render it at all when the
  // user has asked for less motion, or when there is no mouse to follow.
  if (reduceMotion || !hasFinePointer) return null;

  return (
    <motion.div
      animate={{
        scale: isHoveringTarget ? 2.5 : 1,
        opacity: isPointerInWindow ? (isHoveringTarget ? 0.5 : 1) : 0,
      }}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden size-4 rounded-full bg-primary mix-blend-difference md:block"
      initial={{ scale: 1, opacity: 0 }}
      /* Explicit will-change keeps this on its own compositing layer.
       * mix-blend-difference over the smooth-scrolled page otherwise leaves
       * un-invalidated copies of the previous frame trailing behind it. */
      style={{ x: springX, y: springY, willChange: "transform, opacity" }}
      transition={{ duration: 0.2 }}
    />
  );
}
