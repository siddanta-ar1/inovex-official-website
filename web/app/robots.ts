import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/site-url";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Gated by middleware and marked noindex, but keep crawlers off it too.
      disallow: "/admin",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
