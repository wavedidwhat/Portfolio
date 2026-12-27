import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // CourierX had its own page for a couple of days
  redirects: async () => [{ source: "/work/courierx", destination: "/#also", permanent: false }],
  // the art rarely changes, so a returning visitor shouldn't have to ask for it again
  headers: async () => [
    { source: "/:dir(wave|work|icons)/:file*.:ext(webp|png|jpg|svg|bin|mp4)", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=2592000" }] },
  ],
};

export default nextConfig;
