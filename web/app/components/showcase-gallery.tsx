import Link from "next/link";
import { Media } from "./media";
import { ArrowRightIcon } from "./icons";

/*
 * A gallery band for the long text-only stretch between the metrics and the
 * closing sections, which had no imagery at all for roughly two screens.
 *
 * Two kinds of source are mixed deliberately:
 *
 *   - real photographs where one exists (public/*.jpg);
 *   - generated placeholders from public/demo/ where one does not.
 *
 * The placeholders are branded fields with a visible "demo image" label rather
 * than anything that could be mistaken for a real photo. That is the point:
 * whoever supplies the final asset should be able to spot every slot still
 * waiting on one, and nothing here needs a licence or an attribution.
 *
 * Swapping one in is a single `src` change — the ratio, sizing and placeholder
 * are all handled by `Media`.
 */

type Tile = {
  src: string;
  alt: string;
  /** Wider tiles anchor the grid; the rest fill around them. */
  wide?: boolean;
};

const TILES: Tile[] = [
  {
    src: "/hero-hackathon.jpg",
    alt: "Participants working through the night at an Inovex hackathon.",
    wide: true,
  },
  {
    src: "/demo/demo-workshop-16x9.jpg",
    alt: "Placeholder for a workshop photograph.",
  },
  {
    src: "/research-hero.jpg",
    alt: "Researchers at a bench in the Inovex lab.",
  },
  {
    src: "/demo/demo-mentoring-16x9.jpg",
    alt: "Placeholder for a mentoring session photograph.",
  },
  {
    src: "/community-lab.jpg",
    alt: "The Inovex team working together in the community lab.",
    wide: true,
  },
  {
    src: "/demo/demo-showcase-16x9.jpg",
    alt: "Placeholder for a project showcase photograph.",
  },
];

export function ShowcaseGallery() {
  return (
    <section className="w-full bg-surface-container-low/60 dark:bg-surface-container-low/40 backdrop-blur-3xl py-24 md:py-32 overflow-hidden">
      <div className="mx-auto w-full max-w-7xl px-margin-mobile md:px-margin-desktop">
        <div className="mb-14 max-w-2xl">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-primary">
            Inside Inovex
          </p>
          <h2 className="mt-3 font-display text-[32px] md:text-[44px] font-bold leading-[1.1] tracking-tight text-ink-black">
            What it actually looks like
          </h2>
        </div>

        {/*
          A static grid, not a marquee.

          This was an infinite scrolling track with duplicated tiles. The
          reference states its wall of work once and lets it sit — which is the
          better call, because a tile that is moving cannot actually be looked
          at, and duplicating the set to make the loop seamless meant every
          image was requested and decoded twice.

          Six columns so the wide tiles take four and the narrow ones two, which
          fills every row completely; a plain three-column grid with two tile
          weights leaves ragged ends.
        */}
        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {TILES.map((tile) => (
            <li
              className={tile.wide ? "lg:col-span-4" : "lg:col-span-2"}
              key={tile.src}
            >
              <Media
                alt={tile.alt}
                className="h-full rounded-[2rem] border border-card-border/50 shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]"
                imgClassName="transition-transform duration-700 hover:scale-[1.03]"
                ratio="16x9"
                src={tile.src}
                width={tile.wide ? "half" : "third"}
              />
            </li>
          ))}
        </ul>

        <div className="mt-12">
          <Link
            className="inline-flex items-center gap-2 font-display text-button font-semibold text-primary transition-colors duration-200 hover:text-primary-container"
            href="/projects"
          >
            See the work <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
