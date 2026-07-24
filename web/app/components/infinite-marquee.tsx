import { ReactNode } from "react";

interface InfiniteMarqueeProps {
  children: ReactNode;
  speed?: number; // Seconds per full cycle
}

/*
 * CSS-driven rather than framer-motion: a plain keyframe animation can be
 * paused with `animation-play-state` on hover/focus (WCAG 2.2.2) and silenced
 * by a reduced-motion media query, neither of which a JS-driven transform
 * gives you for free. It also lets this stay a server component.
 */
export function InfiniteMarquee({ children, speed = 20 }: InfiniteMarqueeProps) {
  return (
    <div className="marquee mask-image-gradient relative flex w-full overflow-hidden whitespace-nowrap bg-transparent">
      {/*
       * No flex `gap` on purpose — the children carry their own horizontal
       * padding, so the duplicated set tiles at exactly 50% of the track.
       * A gap adds one extra space between the two copies that isn't part of
       * the -50% offset, which made the loop visibly jump every cycle.
       */}
      <div
        className="marquee-track flex w-max shrink-0 items-center"
        style={{ animationDuration: `${speed}s` }}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
