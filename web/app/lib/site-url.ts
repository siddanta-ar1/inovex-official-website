/*
 * Canonical origin, shared by the root metadata, sitemap, and robots so they
 * can't disagree about the deployed hostname.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://inovex-official-website.vercel.app";
