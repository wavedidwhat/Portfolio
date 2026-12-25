import type { MetadataRoute } from "next";
import { work } from "@/data/wave";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    ...work.map((w) => ({ url: `${SITE_URL}/work/${w.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
