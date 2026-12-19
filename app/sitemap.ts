import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://viralab.video",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
  ];
}
