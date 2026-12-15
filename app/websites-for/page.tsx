// app/websites-for/page.tsx  ->  /websites-for  (hub page that links to every industry page)

import Link from "next/link";
import { niches } from "@/lib/niches";
import { pages } from "@/lib/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(pages.industries);

export default function IndustriesPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-28 text-white">
      <h1 className="text-4xl font-semibold md:text-5xl">Websites for local businesses in India</h1>
      <p className="mt-4 max-w-2xl text-lg text-zinc-400">
        NodeNet builds fast, custom-coded websites for the businesses below. Pick yours to see what
        the site includes, what it costs and how long it takes.
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {niches.map((n) => (
          <li key={n.slug}>
            <Link
              href={`/websites-for/${n.slug}`}
              className="block rounded-xl border border-white/10 p-6 transition hover:border-[#84CC16]/60"
            >
              <h2 className="text-xl font-medium">{n.label}</h2>
              <p className="mt-2 text-zinc-400">{n.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
