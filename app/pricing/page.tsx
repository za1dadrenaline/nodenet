import ComparisonTable from "@/components/ComparisonTable";
import Footer from "@/components/footer";
import Cont from "@/components/cont";

import Link from "next/link";
import { pages } from "@/lib/pages";
import { pageMetadata } from "@/lib/seo";
import { Faq } from "@/components/Faq";
import { siteFaqs } from "@/lib/faqs";

export const metadata = pageMetadata(pages.pricing);


export default function Pricing() {
  const tiers = [
    {
      name: "Starter",
      price: "9,999",
      description:
        "Best for businesses that just need a professional presence online, fast.",
      delivery: "Delivered in 5–7 days",
      popular: false,
      features: [
        "1 landing page, custom-designed",
        "Standard responsive layout",
        "Basic contact form",
        "Basic SEO setup",
        "3 rounds of revisions",
        "1 month of support",
      ],
    },
    {
      name: "Growth",
      price: "14,999",
      description:
        "Best for growing businesses that want more leads and conversions.",
      delivery: "Delivered in 7–10 days",
      popular: true,
      features: [
        "Everything in Starter, plus:",
        "3–5 page website",
        "Conversion-focused design (CRO)",
        "Lead capture system (WhatsApp)",
        "Speed optimization",
        "Basic copywriting assistance",
      ],
    },
    {
      name: "Scale",
      price: "25,999",
      description:
        "Best for businesses that need a full-stack web application, not just a website.",
      delivery: "Delivered in 2–4 weeks",
      popular: false,
      features: [
        "Everything in Growth, plus:",
        "Full-stack web app (Next.js + Supabase)",
        "CMS integration (Sanity)",
        "Priority support (3 months)",
        "Advanced SEO + analytics",
        "Unlimited revisions during build",
      ],
    },
  ];

  return (
    <section id="pricing" className="px-6 py-20 text-center scroll-mt-24">
      <h2 className="font-heading font-bold text-3xl md:text-4xl leading-tight mb-4">
        Simple pricing that
        <br />
        grows your business.
      </h2>

      <p className="text-text-muted max-w-lg mx-auto mb-6 leading-relaxed text-sm">
        We don't just build websites. We build digital assets that generate
        leads and drive real revenue.
      </p>

      <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wide border border-border rounded-pill px-4 py-2 mb-14">
        <span className="text-accent">●</span> We only take 3 new projects each month
      </span>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto items-start">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={`text-left rounded-card p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40 ${
              tier.popular
                ? "bg-white text-black border-2 border-accent"
                : "bg-surface border border-border"
            }`}
          >
            <h3 className="font-heading font-bold text-lg mb-1">
              {tier.name}
            </h3>
            <p
              className={`text-xs mb-4 leading-relaxed ${
                tier.popular ? "text-black/60" : "text-text-muted"
              }`}
            >
              {tier.description}
            </p>

            <div className="text-3xl font-heading font-bold mb-1">
              ₹{tier.price}
            </div>
            <div
              className={`text-xs mb-4 ${
                tier.popular ? "text-black/60" : "text-text-muted"
              }`}
            >
              {tier.delivery}
            </div>
          <Link href="/contact">
            <button
              className={`w-full py-2.5 rounded-pill text-sm font-semibold mb-6 transition-colors ${
                tier.popular
                  ? "bg-black text-white hover:bg-black/80"
                  : "bg-accent text-black hover:bg-accent-hover"
              }`}
            >
              Get Started Now
            </button>
          </Link>
            <ul className="flex flex-col gap-2">
              {tier.features.map((f, j) => (
                <li
                  key={j}
                  className={`flex items-start gap-2 text-xs ${
                    tier.popular ? "text-black/80" : "text-text-secondary"
                  }`}
                >
                  <span
                    className={tier.popular ? "text-accent-hover" : "text-accent"}
                  >
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <ComparisonTable />
      <Cont />
      <Faq items={siteFaqs} />
      <Footer />
    </section>
  );
}