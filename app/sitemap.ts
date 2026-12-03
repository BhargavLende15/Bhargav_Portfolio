import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: getSiteUrl().origin,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
