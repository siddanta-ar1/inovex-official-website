import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {SiteFooter} from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { PageHeader } from "../components/page-header";
import { RocketIcon } from "../components/icons";
import { TEAM, initials } from "../lib/site-data";

import { ogImage } from "../lib/og-image";

export const metadata: Metadata = {
  title: "Team & Mentors — Inovex",
  description:
    "The minds behind Inovex: researchers, mentors, and community builders driving the hub forward.",
  openGraph: {
    images: [ogImage("Team & Mentors", "People")],
    title: "Team & Mentors — Inovex",
    description:
      "The minds behind Inovex: researchers, mentors, and community builders driving the hub forward.",
  },
};

export default function TeamPage() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="grow">
        <PageHeader
          eyebrow="#THE_TEAM"
          lead="The minds behind Inovex. A network of dedicated researchers, seasoned mentors, and passionate community builders."
          title="Meet the Innovators"
          tone="ink"
        />

        <TeamContent />
      </main>

      <SiteFooter />
    </>
  );
}