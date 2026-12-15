// app/sitemap.ts  ->  /sitemap.xml
// lastModified is left out on purpose: a made-up date teaches Google to ignore the field.

import type { MetadataRoute } from "next";
import { niches } from "@/lib/niches";
import { aboutPath, services, siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    aboutPath,
    "/services",
    ...services.map((s) => `/services/${s.slug}`),
    "/pricing",
    "/projects",
    "/contact",
    "/websites-for",
    ...niches.map((n) => `/websites-for/${n.slug}`),
  ];

  // Home appears as "https://www.nodenet.in/" here and "https://www.nodenet.in" in its canonical tag.
  // Those are the same URL to crawlers, so no special-casing is needed.
  return paths.map((path) => ({ url: new URL(path, siteConfig.url).toString() }));
}
