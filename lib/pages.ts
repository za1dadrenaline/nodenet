// lib/pages.ts
// Title, description and path for every existing page. Use as:
//   export const metadata = pageMetadata(pages.pricing);
// Titles already contain the brand, so do NOT add a title template in the root layout.

import { aboutPath, inr, plans, siteConfig } from "./site";

const [starter, growth, scale] = plans;

export const pages = {
  home: {
    path: "/",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  about: {
    path: aboutPath,
    title: `About NodeNet — Web Studio Run by ${siteConfig.founder}`,
    description: `NodeNet is a web design and development studio in India run by ${siteConfig.founder}. Talk directly to the developer building your site: custom Next.js builds and plain pricing.`,
  },
  services: {
    path: "/services",
    title: "Web Design, Web Apps, Landing Pages & SEO Services | NodeNet",
    description:
      "Custom website design, full-stack web apps, landing pages and SEO & AIO for small businesses across India.",
  },
  pricing: {
    path: "/pricing",
    title: `Website Pricing in India — From ${inr(starter.price)} | NodeNet`,
    description: `Starter ${inr(starter.price)}, Growth ${inr(growth.price)}, Scale ${inr(scale.price)}: what each website plan includes and how long it takes to deliver.`,
  },
  projects: {
    path: "/projects",
    title: "Our Work: Websites We Designed & Built | NodeNet",
    description:
      "Websites NodeNet has designed and built for local businesses, with what was done in design and backend for each project.",
  },
  contact: {
    path: "/contact",
    title: "Get a Free Quote | NodeNet",
    description:
      "Tell us about your project. We reply within 24 hours, usually much faster over WhatsApp.",
  },
  industries: {
    path: "/websites-for",
    title: "Websites for Local Businesses in India | NodeNet",
    description:
      "Fast, custom-coded websites for clinics, gyms, restaurants, auto shops and solar companies in India.",
  },
  "website-design": {
    path: "/services/website-design",
    title: "Website Design for Small Businesses in India | NodeNet",
    description: `Custom-designed, mobile-first business websites that turn visitors into enquiries and WhatsApp leads. From ${inr(growth.price)}.`,
  },
  "web-applications": {
    path: "/services/web-applications",
    title: "Full-Stack Web Applications on Next.js & Supabase | NodeNet",
    description: `Booking systems, dashboards and database-backed websites for small businesses in India. From ${inr(scale.price)}.`,
  },
  "landing-pages": {
    path: "/services/landing-pages",
    title: `Landing Page Design in India — From ${inr(starter.price)} | NodeNet`,
    description:
      "Single-purpose landing pages with WhatsApp and form lead capture, built and live in days.",
  },
  "seo-aio": {
    path: "/services/seo-aio",
    title: "SEO & AIO — Get Found on Google and in AI Answers | NodeNet",
    description:
      "Technical SEO, local SEO and Google Business Profile, structured data and FAQ content for small businesses in India.",
  },
  privacy: { path: "/privacy", title: "Privacy Policy | NodeNet", description: "How NodeNet collects, uses and protects your information." },
terms: { path: "/terms", title: "Terms of Service | NodeNet", description: "The terms that apply when you work with NodeNet." },
} as const;
