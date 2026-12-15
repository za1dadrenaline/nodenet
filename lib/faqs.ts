// lib/faqs.ts
// Answers are written from what your own pages already say. Prices and timings come from lib/site.ts.
// Keep every answer a plain string: the same text is shown on the page and used in the FAQPage schema.

import { inr, plans, siteConfig } from "./site";

export type FaqItem = { q: string; a: string };

const [starter, growth, scale] = plans;

export const siteFaqs: FaqItem[] = [
  {
    q: "How much does a website cost for a small business in India?",
    a: `At NodeNet, a custom landing page starts at ${inr(starter.price)}, a 3–5 page business website at ${inr(growth.price)}, and a full-stack web app with bookings and a CMS at ${inr(scale.price)}. Each plan's inclusions are listed on this page, and the first consultation is free.`,
  },
  {
    q: "How long does it take to build a business website?",
    a: `Starter landing pages are delivered in ${starter.delivery}, 3–5 page Growth websites in ${growth.delivery}, and full-stack web apps in ${scale.delivery}.`,
  },
  {
    q: "Do you use WordPress or ready-made templates?",
    a: "No. NodeNet builds custom-coded websites with Next.js and deploys them on Vercel's global CDN, so pages load fast even on slow mobile connections. You see and approve a full Figma design before any code is written.",
  },
  {
    q: "Can customers contact my business on WhatsApp from the website?",
    a: "Yes. Growth and Scale sites include WhatsApp lead capture alongside a contact form, so enquiries reach you directly on WhatsApp.",
  },
  {
    q: "Which businesses does NodeNet build websites for?",
    a: "NodeNet focuses on local Indian businesses: clinics, gyms, restaurants, auto shops and solar companies. Any small business that needs more enquiries, calls or bookings can work with NodeNet.",
  },
  {
    q: "Do you offer SEO and AI search optimisation?",
    a: "Yes. NodeNet's SEO & AIO service covers a technical SEO audit and fixes, local SEO and Google Business Profile setup, structured data, and FAQ content written so it can be picked up in Google and in AI answers such as ChatGPT and Perplexity. It is quoted per project.",
  },
  {
    q: "What support do I get after launch?",
    a: `Every plan includes post-launch support: ${starter.support} on Starter, ${growth.support} on Growth and ${scale.support} on Scale.`,
  },
  {
    q: "How do I get started?",
    a: "Message NodeNet on WhatsApp or fill in the contact form. The first consultation is free with no obligation, and you get a reply within 24 hours, usually much faster over WhatsApp.",
  },
  {
    q: "Who runs NodeNet?",
    a: `NodeNet is run by ${siteConfig.founder}, a full-stack developer. You work directly with the person building your site, with no account manager in between.`,
  },
  {
    q: "Is NodeNet related to other companies called Nodenet?",
    a: "No. NodeNet (nodenet.in), also called NodeNet Studio, is an independent web design and development studio in India. It is not related to hosting, networking or mesh-network projects that share a similar name.",
  },
];
