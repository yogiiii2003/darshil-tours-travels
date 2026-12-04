import type { MetadataRoute } from "next";
import { business } from "@/config/business";
import { places } from "@/data/places";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = business.siteUrl.replace(/\/$/, "");
  const pages = ["", "/sightseeing/", "/services/", "/fleet/", "/about/", "/contact/"];
  return [
    ...pages.map((p) => ({ url: `${base}${p || "/"}`, changeFrequency: "monthly" as const, priority: p ? 0.8 : 1 })),
    ...places.map((p) => ({ url: `${base}/places/${p.slug}/`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
