import Link from "next/link";
import { Media } from "./media";
import { ArrowRightIcon } from "./icons";
import { NAV_TREE } from "../lib/site-data";

/*
 * The four programmes, as a flat grid.
 *
 * This was a tab strip: one panel visible, the other three behind a click.
 * The reference shows all four at once, and that is the better call here —
 * a visitor arriving cold does not know which of these describes them, so
 * hiding three quarters of the answer behind a control they have to discover
 * is the wrong trade. Showing everything also means no tablist semantics, no
 * inert panels, and no client-side state at all.
 *
 * Which is why there is no "use client" any more: this renders on the server
 * and ships no JavaScript.
 */

type Programme = {
  title: string;
  href: string;
  image: string;
  alt: string;
  body: string;
};

const PROGRAMMES: Programme[] = [
  {
    title: "Career Development",
    href: "/career",
    image: "/hero-hackathon.jpg",
    alt: "Young developers working together at an Inovex hackathon.",
    body: "Structured mentorship and skill-building programmes designed to turn passion into a professional tech career.",
  },
  {
    title: "Research",
    href: "/research",
    image: "/research-hero.jpg",
    alt: "Researchers at work in the Inovex lab.",
    body: "An open lab where students publish, contribute upstream and take on problems that do not have a textbook answer yet.",
  },
  {
    title: "Initiatives",
    href: "/initiatives",
    image: "/initiatives-hero.jpg",
    alt: "Participants at an Inovex workshop session.",
    body: "Learning tracks, workshops and hackathons that run all year and stay free to join.",
  },
  {
    title: "Services",
    href: "/services",
    image: "/community-lab.jpg",
    alt: "The Inovex team collaborating on client work.",
    body: "Client work delivered by the same people who run the programmes, which is what funds them.",
  },
];

/* The bullets under each card are that hub's real nav children, so a section
 * added to the tree appears here without a second edit. Capped at four to keep
 * the four cards the same height. */
function navChildren(href: string) {
  return (NAV_TREE.find((item) => item.href === href)?.children ?? []).slice(0, 4);
}

function CheckIcon() {
  return (
    <svg
      aria-hidden
      className="mt-0.5 h-4 w-4 shrink-0 text-[#00A94F]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      viewBox="0 0 24 24"
    >
      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ProductPreview() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto mb-16 max-w-2xl text-center">
        <h2 className="font-display text-3xl font-bold tracking-tight text-ink-black md:text-[44px]">
          What would you like to build?
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
        {PROGRAMMES.map((programme) => (
          <article
            className="flex flex-col overflow-hidden rounded-3xl border border-card-border/50 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgb(0,0,0,0.12)] dark:bg-[#171A23] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] dark:hover:shadow-[0_20px_60px_rgb(0,0,0,0.4)]"
            key={programme.href}
          >
            {/* quarter, not third: four across at lg means each card is ~25vw,
              * and that is the number that decides which file gets downloaded. */}
            <Media
              alt={programme.alt}
              ratio="16x9"
              src={programme.image}
              width="quarter"
            />

            <div className="flex flex-1 flex-col p-7">
              <h3 className="font-display text-[22px] font-bold leading-tight text-ink-black">
                {programme.title}
              </h3>
              <p className="mt-3 text-body-md text-on-surface-variant">
                {programme.body}
              </p>

              {/* mt-auto pins the list and CTA to the bottom, so the four cards
                * align across the row however long the body copy runs. */}
              <ul className="mt-6 space-y-3">
                {navChildren(programme.href).map((child) => (
                  <li className="flex items-start gap-3" key={child.href}>
                    <CheckIcon />
                    <span className="text-[15px] font-medium leading-snug text-ink-black">
                      {child.label}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <Link
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-display text-base font-bold text-white shadow-[var(--shadow-primary)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-primary-hover)] active:scale-[0.98]"
                  href={programme.href}
                >
                  Get started
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
