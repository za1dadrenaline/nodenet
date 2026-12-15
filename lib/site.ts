// lib/site.ts
// Single source of truth for every public fact about NodeNet.
// Metadata, JSON-LD, llms.txt, the sitemap, the FAQ and the industry pages all read from here,
// so a price or a phone number can never disagree between pages again.

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

// ONE price list. Render the home page and the pricing page from this too.
export const plans = [
  {
    id: "starter",
    name: "Starter",
    price: 9999,
    delivery: "5–7 days",
    scope: "1 custom-designed landing page",
    support: "1 month of support",
  },
  {
    id: "growth",
    name: "Growth",
    price: 14999,
    delivery: "7–10 days",
    scope: "3–5 page conversion-focused website with WhatsApp lead capture",
    support: "2 months of support",
  },
  {
    id: "scale",
    name: "Scale",
    price: 25999,
    delivery: "2–4 weeks",
    scope: "Full-stack web app (Next.js + Supabase) with Sanity CMS",
    support: "3 months of priority support",
  },
] as const;

export const services = [
  {
    slug: "website-design",
    name: "Website Design",
    from: 14999,
    description:
      "Custom-designed, mobile-first business websites with a conversion-focused layout that loads in under 2 seconds.",
  },
  {
    slug: "web-applications",
    name: "Full-Stack Web Applications",
    from: 25999,
    description:
      "Booking systems, dashboards and database-backed dynamic content built on Next.js and Supabase.",
  },
  {
    slug: "landing-pages",
    name: "High-Converting Landing Pages",
    from: 9999,
    description:
      "Single-purpose pages that capture one action, built and live in days, with WhatsApp and form lead capture.",
  },
  {
    slug: "seo-aio",
    name: "SEO & AIO",
    from: null,
    description:
      "Technical SEO, local SEO and Google Business Profile, structured data and FAQ content so your business is found on Google and in AI answers.",
  },
] as const;

export type ServiceSlug = (typeof services)[number]["slug"];

export const aboutPath = "/Aboutpage"; // change to "/about" if you rename the route

export type SiteConfig = {
  name: string;
  alternateName: string;
  url: string;
  locale: string;
  title: string;
  description: string;
  phone: string;
  whatsappUrl: string;
  email: string;
  founder: string;
  city: string;
  region: string;
  sameAs: string[];
};

export const siteConfig: SiteConfig = {
  name: "NodeNet",
  alternateName: "NodeNet Studio",
  // Canonical host. The apex (nodenet.in) redirects to www, so keep www here.
  url: "https://www.nodenet.in",
  locale: "en_IN",
  title: "NodeNet — Custom Websites for Small Businesses in India",
  description: `Custom-coded websites for clinics, gyms, restaurants and local businesses across India. WhatsApp lead capture, loads in under 2 seconds. From ${inr(plans[0].price)}.`,
  phone: "+91 93439 52413", // taken from your wa.me link
  whatsappUrl: "https://wa.me/919343952413",
  // Pre-filled from your /contact and /Aboutpage pages. Empty a value to leave it out of structured data.
  email: "khan2710zaid@gmail.com",
  founder: "Zaid Khan",
  // Optional. Empty = omitted everywhere. Only fill if you're happy to publish them.
  city: "",
  region: "",
  // Profiles that really exist (LinkedIn page, Instagram, GitHub, Clutch…). Empty is fine; fake URLs are not.
  sameAs: [],
};
