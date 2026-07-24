import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import {
  ArrowRightIcon,
  BiotechIcon,
  ChipIcon,
  GlobeIcon,
  GroupsIcon,
  HubIcon,
  RobotIcon,
  ShieldIcon,
} from "../components/icons";

export const metadata: Metadata = {
  title: "Join the Movement — Inovex",
  description:
    "Register for access to Inovex lab resources, mentorship programs, and a network of innovators.",
};

const SKILLSETS = [
  { value: "web", label: "Web", Icon: GlobeIcon },
  { value: "ai", label: "AI/ML", Icon: RobotIcon },
  { value: "cyber", label: "Cyber", Icon: ShieldIcon },
  { value: "hardware", label: "H/W", Icon: ChipIcon },
];

const BENEFITS = [
  {
    Icon: HubIcon,
    title: "Networking",
    body: "Connect with like-minded peers, industry professionals, and potential co-founders in a high-energy environment.",
  },
  {
    Icon: GroupsIcon,
    title: "Mentorship",
    body: "Gain guidance from experienced seniors and alumni who have successfully navigated the tech ecosystem.",
  },
  {
    Icon: BiotechIcon,
    title: "Lab Access",
    body: "Utilize our shared hardware, cloud credits, and specialized software tools to bring your ideas to life.",
  },
];

export default function CommunityPage() {
  return (
    <>
      <SiteHeader active="Community" />

      <main className="relative flex grow flex-col md:flex-row">
        <div
          aria-hidden
          className="grid-pattern pointer-events-none absolute inset-0 z-0 opacity-50"
        />

        <section className="relative z-10 w-full border-ink-black bg-paper-white p-margin-mobile md:w-3/5 md:border-r-2 md:p-margin-desktop">
          <div className="mx-auto mt-8 max-w-2xl">
            <header className="mb-12">
              <p className="mb-4 inline-block rounded-sm bg-ink-black px-3 py-1 font-code text-label-code uppercase tracking-widest text-paper-white">
                #Join_The_Movement
              </p>
              <h1 className="mb-4 font-display text-headline-lg-mobile uppercase tracking-tighter text-ink-black md:text-display">
                Build
                <br />
                The Future.
              </h1>
              <p className="max-w-xl border-l-4 border-primary pl-4 text-body-lg text-secondary">
                Register to access lab resources, mentorship programs, and a
                network of innovators pushing the boundaries of technology.
              </p>
            </header>

            {/* Presentational only — no endpoint or submit handler is wired up. */}
            <form className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label
                    className="mb-2 block font-code text-label-code text-secondary"
                    htmlFor="name"
                  >
                    Full Name
                  </label>
                  <input
                    className="input-line w-full py-2"
                    id="name"
                    name="name"
                    placeholder="Jane Doe"
                    type="text"
                  />
                </div>
                <div>
                  <label
                    className="mb-2 block font-code text-label-code text-secondary"
                    htmlFor="email"
                  >
                    Email Address
                  </label>
                  <input
                    className="input-line w-full py-2"
                    id="email"
                    name="email"
                    placeholder="jane@university.edu"
                    type="email"
                  />
                </div>
              </div>

              <fieldset>
                <legend className="mb-4 block font-code text-label-code text-secondary">
                  Primary Skillset
                </legend>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  {SKILLSETS.map((skill) => (
                    <label className="cursor-pointer" key={skill.value}>
                      <input
                        className="peer sr-only"
                        name="skillset"
                        type="radio"
                        value={skill.value}
                      />
                      <div className="rounded-sm border-2 border-ink-black p-4 text-center font-display text-button transition-colors hover:bg-surface-container-low peer-checked:border-primary peer-checked:bg-primary peer-checked:text-paper-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary">
                        <skill.Icon className="mx-auto mb-2 size-6" />
                        {skill.label}
                      </div>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="pt-4">
                <label
                  className="mb-2 block font-code text-label-code text-secondary"
                  htmlFor="motivation"
                >
                  Why do you want to join?
                </label>
                <textarea
                  className="w-full resize-none rounded-sm border-2 border-ink-black bg-transparent p-4 text-body-md transition-colors focus:border-primary focus:bg-surface-container-low focus:outline-none"
                  id="motivation"
                  name="motivation"
                  placeholder="Tell us about your projects or goals..."
                  rows={4}
                />
              </div>

              <div className="pt-6">
                <button
                  className="brutalist-shadow flex w-full items-center justify-center gap-2 rounded-sm border-2 border-ink-black bg-primary px-8 py-4 font-display text-button uppercase tracking-wider text-on-primary"
                  type="button"
                >
                  Submit Application <ArrowRightIcon className="size-5" />
                </button>
              </div>
            </form>
          </div>
        </section>

        <aside className="relative z-10 flex w-full flex-col justify-center border-t-2 border-ink-black bg-surface-container p-margin-mobile md:w-2/5 md:border-t-0 md:p-margin-desktop">
          <div className="mx-auto max-w-md">
            <h2 className="mb-12 font-display text-headline-lg-mobile uppercase tracking-tight text-ink-black md:text-headline-lg">
              Member
              <br />
              Benefits
            </h2>

            <div className="space-y-8">
              {BENEFITS.map((benefit) => (
                <div className="group flex items-start gap-6" key={benefit.title}>
                  <div className="brutalist-shadow flex size-14 shrink-0 items-center justify-center rounded-sm border-2 border-ink-black bg-paper-white text-primary transition-transform group-hover:-translate-y-1">
                    <benefit.Icon className="size-7" />
                  </div>
                  <div>
                    <h3 className="mb-2 font-display text-headline-md text-ink-black">
                      {benefit.title}
                    </h3>
                    <p className="text-body-md text-secondary">{benefit.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative mt-16 h-48 overflow-hidden rounded-sm border-2 border-ink-black">
              <Image
                alt="High-contrast black and white photograph of a busy technology innovation lab."
                className="size-full object-cover opacity-80 contrast-125 grayscale"
                height={279}
                src="/community-lab.jpg"
                width={512}
              />
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                className="brutalist-border rounded-sm px-4 py-2 font-code text-label-code text-ink-black transition-colors hover:bg-paper-white"
                href="/events"
              >
                Events &amp; Sessions
              </Link>
              <Link
                className="brutalist-border rounded-sm px-4 py-2 font-code text-label-code text-ink-black transition-colors hover:bg-paper-white"
                href="/team"
              >
                Team &amp; Mentors
              </Link>
            </div>
          </div>
        </aside>
      </main>

      <SiteFooter />
    </>
  );
}
