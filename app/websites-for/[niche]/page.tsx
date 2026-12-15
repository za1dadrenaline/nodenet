// app/websites-for/[niche]/page.tsx  ->  /websites-for/clinics, /gyms, /restaurants, /auto-shops, /solar-companies
// Next 15+: `params` is a Promise.

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { niches } from "@/lib/niches";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { inr, plans, siteConfig } from "@/lib/site";

type Props = { params: Promise<{ niche: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return niches.map((n) => ({ niche: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { niche } = await params;
  const n = niches.find((x) => x.slug === niche);
  if (!n) return {};
  return pageMetadata({
    title: n.title,
    description: n.description,
    path: `/websites-for/${n.slug}`,
  });
}

export default async function NichePage({ params }: Props) {
  const { niche } = await params;
  const n = niches.find((x) => x.slug === niche);
  if (!n) notFound();

  const waLink = `${siteConfig.whatsappUrl}?text=${encodeURIComponent(
    `Hi, I'm interested in a website for my ${n.singular}`,
  )}`;
  const others = niches.filter((x) => x.slug !== n.slug);

  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-8 pt-28 text-white">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/websites-for" },
          { name: n.label, path: `/websites-for/${n.slug}` },
        ])}
      />

      <header>
        <p className="text-sm uppercase tracking-widest text-[#84CC16]">
          NodeNet · Websites for {n.label}
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight md:text-5xl">{n.h1}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">{n.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={waLink}
            className="rounded-lg bg-[#84CC16] px-5 py-3 font-medium text-black transition hover:opacity-90"
          >
            Get a free quote on WhatsApp
          </a>
          <Link
            href="/pricing"
            className="rounded-lg border border-white/20 px-5 py-3 font-medium transition hover:border-[#84CC16]/60"
          >
            See pricing
          </Link>
        </div>
      </header>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold md:text-3xl">
          Where {n.singular} websites usually fall short
        </h2>
        <ul className="mt-6 space-y-3 text-zinc-400">
          {n.problems.map((p) => (
            <li key={p} className="flex gap-3">
              <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#84CC16]" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold md:text-3xl">What your {n.singular} website includes</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {n.features.map((f) => (
            <div key={f.title} className="rounded-xl border border-white/10 p-6">
              <h3 className="text-lg font-medium">{f.title}</h3>
              <p className="mt-2 leading-relaxed text-zinc-400">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold md:text-3xl">What it costs</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {plans.map((p) => (
            <div key={p.id} className="rounded-xl border border-white/10 p-6">
              <h3 className="text-lg font-medium">{p.name}</h3>
              <p className="mt-1 text-3xl font-semibold text-[#84CC16]">{inr(p.price)}</p>
              <p className="mt-3 text-zinc-300">{p.scope}</p>
              <p className="mt-2 text-sm text-zinc-500">
                Delivered in {p.delivery} · {p.support}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-zinc-500">
          <Link href="/pricing" className="underline underline-offset-4">
            Full plan details
          </Link>
        </p>
      </section>

      <Faq items={n.faqs} heading={`${n.label}: common questions`} />

      <nav aria-label="Other industries" className="mx-auto max-w-3xl px-4 pb-16">
        <h2 className="text-lg font-medium">Websites for other industries</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link
                href={`/websites-for/${o.slug}`}
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300 transition hover:border-[#84CC16]/60"
              >
                {o.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
