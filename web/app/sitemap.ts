import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/site-url";

/* Public routes only — /admin/* is behind the session gate and noindex. */
const ROUTES = [
  { path: "", priority: 1 },
  { path: "/initiatives", priority: 0.8 },
  { path: "/research", priority: 0.8 },
  { path: "/projects", priority: 0.8 },
  { path: "/career", priority: 0.8 },
  { path: "/community", priority: 0.8 },
  { path: "/events", priority: 0.6 },
  { path: "/team", priority: 0.6 },
  { path: "/projects/neuralnet-topology-visualizer", priority: 0.5 },
  { path: "/startups/datamesh-io", priority: 0.5 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  }));
}
