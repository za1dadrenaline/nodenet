// lib/seo.ts
// pageMetadata(): per-page title/description/canonical/OpenGraph/Twitter.
// *Schema(): JSON-LD builders. Render them with <JsonLd data={...} />.

import type { Metadata } from "next";
import type { FaqItem } from "./faqs";
import { inr, plans, services, siteConfig, type ServiceSlug } from "./site";

type Json = Record<string, unknown>;

export const abs = (path = "/") => new URL(path, siteConfig.url).toString();

const orgId = `${siteConfig.url}/#organization`;
const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "NodeNet — websites that bring leads",
};

/**
 * Per-page metadata. Canonical and og:url are set for THIS page only, so they are never
 * inherited from the layout. Needs `metadataBase` in the root layout to resolve to absolute URLs.
 */
export function pageMetadata(
  page: { title: string; description: string; path: string },
  opts: { noindex?: boolean } = {},
): Metadata {
  const { title, description, path } = page;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      title,
      description,
      url: path,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
    ...(opts.noindex ? { robots: { index: false, follow: false } } : {}),
  };
}

/** Site-wide entity: who NodeNet is. Render once in the root layout. */
export function organizationSchema(): Json {
  const { name, alternateName, url, description, phone, email, founder, city, region, sameAs } =
    siteConfig;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": orgId,
        name,
        alternateName,
        url,
        description,
        image: abs(ogImage.url),
        telephone: phone,
        ...(email ? { email } : {}),
        priceRange: `${inr(plans[0].price)}–${inr(plans[2].price)}`,
        areaServed: { "@type": "Country", name: "India" },
        address: {
          "@type": "PostalAddress",
          addressCountry: "IN",
          ...(city ? { addressLocality: city } : {}),
          ...(region ? { addressRegion: region } : {}),
        },
        knowsAbout: [
          "Website design",
          "Web development",
          "Landing pages",
          "Local SEO",
          "AI search optimization",
          "Next.js",
        ],
        ...(sameAs.length ? { sameAs } : {}),
        ...(founder
          ? { founder: { "@type": "Person", name: founder, jobTitle: "Founder & Developer" } }
          : {}),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Website design and development services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: s.name,
              description: s.description,
              url: abs(`/services/${s.slug}`),
            },
            ...(s.from
              ? {
                  priceSpecification: {
                    "@type": "PriceSpecification",
                    minPrice: s.from,
                    priceCurrency: "INR",
                  },
                }
              : {}),
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name,
        inLanguage: "en-IN",
        publisher: { "@id": orgId },
      },
    ],
  };
}

/** One per service page (/services/<slug>). */
export function serviceSchema(slug: ServiceSlug): Json {
  const s = services.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service slug: ${slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${abs(`/services/${s.slug}`)}#service`,
    name: s.name,
    serviceType: s.name,
    description: s.description,
    url: abs(`/services/${s.slug}`),
    provider: { "@id": orgId },
    areaServed: { "@type": "Country", name: "India" },
    ...(s.from
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: s.from,
              priceCurrency: "INR",
            },
          },
        }
      : {}),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function faqSchema(items: FaqItem[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}
