"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
}

export function InteractiveCard({ children, className = "" }: InteractiveCardProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  // Null until something has actually located the spotlight. It used to start
  // at {0, 0}, which is a real coordinate — so keyboard-focusing a card the
  // pointer had never visited switched on a 600px circle centred on the
  // card's top-left corner.
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const div = divRef.current;
    if (!div) return;

    // The previous version also bailed out while focused, which froze the
    // spotlight at whatever it last showed and left it ignoring the mouse for
    // as long as focus stayed inside. The pointer is the more specific signal;
    // let it win.
    const rect = div.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleFocus = (e: React.FocusEvent<HTMLDivElement>) => {
    setIsFocused(true);

    const div = divRef.current;
    const target = e.target as HTMLElement | null;
    if (!div || !target) return;

    // Keyboard focus carries no pointer position, so centre the spotlight on
    // whatever actually took focus rather than leaving it wherever it was.
    const rect = div.getBoundingClientRect();
    const focused = target.getBoundingClientRect();
    setPosition({
      x: focused.left + focused.width / 2 - rect.left,
      y: focused.top + focused.height / 2 - rect.top,
    });
  };

  const handleBlur = () => setIsFocused(false);
  const handleMouseEnter = () => setIsHovered(true);
  // Blur used to hide the spotlight outright, dropping it while the pointer
  // was still inside the card. The two sources are tracked separately now.
  const handleMouseLeave = () => {
    setIsHovered(false);
    setPosition(null);
  };

  const isVisible = (isHovered || isFocused) && position !== null;

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${className}`}
    >
      <motion.div
        animate={{ opacity: isVisible ? 1 : 0 }}
        aria-hidden
        initial={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="pointer-events-none absolute -inset-px rounded-xl"
        style={{
          background: `radial-gradient(600px circle at ${position?.x ?? 0}px ${position?.y ?? 0}px, rgba(0, 82, 255, 0.1), transparent 40%)`,
        }}
      />
      {children}
    </div>
  );
}
