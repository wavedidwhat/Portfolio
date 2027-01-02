import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // the art rarely changes, so a returning visitor shouldn't have to ask for it again
  headers: async () => [
    { source: "/:dir(wave|work|icons)/:file*.:ext(webp|png|jpg|svg|bin|mp4)", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=2592000" }] },
  ],
};

export default nextConfig;
