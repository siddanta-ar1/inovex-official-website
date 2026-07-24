"use client";

import { useEffect, useRef, useState } from "react";

/*
 * Renders the final figure during SSR so crawlers and no-JS visitors see the
 * real number — the previous version started at 0, which meant the "Global
 * Impact" band shipped as "0+ / 0+ / 0+" in the HTML.
 *
 * State therefore starts at `value` (matching SSR, so hydration is clean) and
 * the count-up simply overwrites it from ~0 on its first animation frame once
 * the element scrolls into view.
 */
export function AnimatedCounter({
  value,
  duration = 2000,
}: {
  value: number;
  duration?: number;
}) {
  const [count, setCount] = useState(value);
  const [isVisible, setIsVisible] = useState(false);
  const nodeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = nodeRef.current;
    // Counting up is decorative; reduced motion keeps the final figure.
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let frame = 0;
    let startTime: number | null = null;

    const animate = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(eased * value));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    // The old version never cancelled this, so an unmount mid-count left the
    // chain running and setting state on a dead component.
    return () => cancelAnimationFrame(frame);
  }, [isVisible, value, duration]);

  return <span ref={nodeRef}>{count}</span>;
}
