import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IconArrowUpRight } from "@tabler/icons-react";
import { getService, services } from "@/lib/services";
import FaqList from "@/components/faqList";
import HowWeDeliver from "@/components/howwedeliver";
import Cont from "@/components/cont";
import Footer from "@/components/footer";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: `/services/${s.slug}` },
  };
}

// Same pill used across the site
function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wide bg-surface/80 border border-border rounded-pill px-4 py-2">
      <span className="text-accent">●</span> {children}
    </span>
  );
}

// Same CTA as your hero: green pill + dark arrow circle
function PrimaryCta({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-5 bg-accent text-black rounded-pill pl-7 pr-2 py-2 text-base font-medium hover:bg-accent-hover transition-colors"
    >
      {children}
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#111] text-white">
        <IconArrowUpRight
          size={20}
          className="transition-transform duration-300 group-hover:rotate-45"
        />
      </span>
    </Link>
  );
}

function SecondaryCta({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="border border-border bg-black/30 text-white text-base rounded-pill px-7 py-3.5 hover:border-accent/50 transition-colors"
    >
      {children}
    </Link>
  );
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const others = services.filter((o) => o.slug !== s.slug);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: s.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero */}
      <section className="relative px-6 pt-36 pb-20 text-center overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(132,204,22,0.12),transparent_70%)]"
        />
        <div className="relative max-w-3xl mx-auto">
          <Pill>{s.title.toUpperCase()}</Pill>
          <h1 className="font-heading font-bold text-4xl md:text-5xl leading-tight mt-6 mb-5">
            {s.heroTitle}
          </h1>
          <p className="text-text-muted leading-relaxed max-w-xl mx-auto">
            {s.heroText}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
            <PrimaryCta href="/contact">Get Started Now</PrimaryCta>
            <SecondaryCta href="/pricing">See pricing</SecondaryCta>
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="px-6 py-20">
        <div className="text-center mb-12">
          <Pill>WHAT&apos;S INCLUDED</Pill>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {s.included.map((item, i) => (
            <div
              key={item.title}
              className="border border-border bg-surface/60 rounded-card p-6
                         transition-all duration-300 ease-out
                         hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40 hover:border-accent/40"
            >
              <span className="font-mono text-xs text-text-muted">
                0{i + 1}
              </span>
              <h3 className="font-heading font-bold text-lg mt-1 mb-2">
                {item.title}
              </h3>
              <p className="text-text-muted text-sm leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Process: reuses your existing component */}
      <HowWeDeliver />

      {/* Pricing strip */}
      <section className="px-6 py-10">
        <div className="max-w-3xl mx-auto border border-border bg-surface/60 rounded-card p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 text-left">
          <div>
            <span className="font-mono text-xs text-text-muted">
              {s.startingAt ? `STARTING AT · ${s.startingAt.plan.toUpperCase()}` : "PRICING"}
            </span>
            {s.startingAt ? (
              <>
                <div className="font-heading font-bold text-3xl mt-1">
                  ₹{s.startingAt.price}
                </div>
                <div className="text-text-muted text-xs mt-1">
                  {s.startingAt.delivery}
                </div>
              </>
            ) : (
              <>
                <div className="font-heading font-bold text-2xl mt-1">
                  Custom quote
                </div>
                <div className="text-text-muted text-xs mt-1">
                  Depends on your site and goals. Tell us what you need.
                </div>
              </>
            )}
          </div>
          <PrimaryCta href={s.startingAt ? "/pricing" : "/contact"}>
            {s.startingAt ? "Compare all plans" : "Get a quote"}
          </PrimaryCta>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-20">
        <div className="text-center mb-12">
          <Pill>FAQ</Pill>
          <h2 className="font-heading font-bold text-3xl md:text-4xl leading-tight mt-6">
            Ask us anything.
          </h2>
        </div>
        <FaqList faqs={s.faqs} />
      </section>

      {/* Other services */}
      <section className="px-6 py-10">
        <div className="max-w-5xl mx-auto">
          <span className="font-mono text-xs text-text-muted block text-center mb-5">
            OTHER SERVICES
          </span>
          <div className="grid sm:grid-cols-3 gap-4">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/services/${o.slug}`}
                className="border border-border rounded-card p-5 text-left
                           transition-all duration-300 ease-out
                           hover:-translate-y-1 hover:border-accent/40"
              >
                <span className="font-mono text-xs text-text-muted">{o.number}</span>
                <div className="font-heading font-bold mt-1">{o.title}</div>
                <span className="text-accent text-xs font-mono mt-3 inline-block">
                  Learn more →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Cont />
      <Footer />
    </main>
  );
}