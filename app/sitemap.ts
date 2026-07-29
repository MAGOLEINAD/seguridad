import type { MetadataRoute } from "next";
import { servicios } from "@/content/servicios";
import { siteUrl } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/servicios`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/nosotros`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${siteUrl}/contacto`, changeFrequency: "yearly", priority: 0.7 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = servicios.map((servicio) => ({
    url: `${siteUrl}/servicios/${servicio.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes];
}
