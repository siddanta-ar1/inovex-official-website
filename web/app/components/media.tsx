import Image from "next/image";
import { blurFor } from "../lib/image-blur";

/*
 * The site's one image primitive.
 *
 * Raw next/image call sites kept getting the same three things wrong, and each
 * one is invisible until you look at a network panel or a slow connection:
 *
 *   - `fill` with no `sizes`, which makes Next assume the image occupies the
 *     full viewport and ship the largest srcset candidate for a card that is
 *     actually a third of a column;
 *   - no placeholder, so every photo pops in from an empty box;
 *   - an aspect ratio expressed only as a fixed pixel height, which crops
 *     differently at every breakpoint.
 *
 * Media takes a ratio and a width descriptor instead, and derives the rest.
 */

/** Fixed ratios rather than arbitrary values, so pages stay visually aligned. */
const RATIO = {
  "16x9": "aspect-video",
  "4x3": "aspect-4/3",
  "3x2": "aspect-3/2",
  "1x1": "aspect-square",
  "21x9": "aspect-21/9",
} as const;

/*
 * How wide the image actually renders, as a fraction of the viewport at each
 * breakpoint. This is the number that decides which file a browser downloads,
 * and guessing it is what `sizes` exists to prevent.
 */
const WIDTHS = {
  /** Edge to edge — hero bands. */
  full: "100vw",
  /** Half of the content column on desktop, full width below. */
  half: "(min-width: 768px) 50vw, 100vw",
  /** A third — three-up card grids. */
  third: "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw",
  /** A quarter — four-up grids and logo walls. */
  quarter: "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw",
  /** Small fixed art: avatars, chips. */
  thumb: "96px",
} as const;

export type MediaRatio = keyof typeof RATIO;
export type MediaWidth = keyof typeof WIDTHS;

type MediaProps = {
  src: string;
  alt: string;
  ratio?: MediaRatio;
  /** Which `sizes` descriptor to use. Defaults to a third-column card. */
  width?: MediaWidth;
  /** Set on the LCP image only — usually one per page. */
  priority?: boolean;
  /** Classes for the wrapper (rounding, border, shadow). */
  className?: string;
  /** Classes for the <img> itself (object-position, transforms). */
  imgClassName?: string;
};

export function Media({
  src,
  alt,
  ratio = "16x9",
  width = "third",
  priority = false,
  className = "",
  imgClassName = "",
}: MediaProps) {
  const blurDataURL = blurFor(src);

  return (
    <div className={`relative overflow-hidden ${RATIO[ratio]} ${className}`}>
      <Image
        alt={alt}
        className={`object-cover ${imgClassName}`}
        fill
        src={src}
        sizes={WIDTHS[width]}
        /* A blurDataURL without placeholder="blur" is ignored, and
         * placeholder="blur" without a blurDataURL throws — so both are
         * driven by whether the generated map knows this file. */
        {...(blurDataURL ? { placeholder: "blur" as const, blurDataURL } : {})}
        /* priority and loading are mutually exclusive in next/image. */
        {...(priority ? { priority: true } : { loading: "lazy" as const })}
      />
    </div>
  );
}

/*
 * Logos are not photographs: they are flat art with their own intrinsic
 * dimensions and generally transparent, so they want `object-contain`, no
 * blur placeholder, and their real width/height rather than a fill box.
 */
export function LogoImage({
  src,
  alt,
  width,
  height,
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}) {
  return (
    <Image
      alt={alt}
      className={`w-auto object-contain ${className}`}
      height={height}
      src={src}
      width={width}
    />
  );
}
