import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // /startups/<slug> profiles exist but there is no index page, so the
      // bare path 404'd. Send it to the section that lists the portfolio.
      {
        source: "/startups",
        destination: "/research#incubator",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
