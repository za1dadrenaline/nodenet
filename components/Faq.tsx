// components/Faq.tsx
// Visible Q&A plus matching FAQPage schema. The visible text is what AI answers actually quote;
// the schema just makes the question/answer pairs unambiguous.

import type { FaqItem } from "@/lib/faqs";
import { faqSchema } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

export function Faq({
  items,
  heading = "Frequently asked questions",
}: {
  items: FaqItem[];
  heading?: string;
}) {
  return (
    <section aria-labelledby="faq-heading" className="mx-auto w-full max-w-3xl px-4 py-16">
      <h2 id="faq-heading" className="text-2xl font-semibold text-white md:text-3xl">
        {heading}
      </h2>
      <div className="mt-8 divide-y divide-white/10">
        {items.map(({ q, a }) => (
          <div key={q} className="py-6">
            <h3 className="text-lg font-medium text-white">{q}</h3>
            <p className="mt-2 leading-relaxed text-zinc-400">{a}</p>
          </div>
        ))}
      </div>
      <JsonLd data={faqSchema(items)} />
    </section>
  );
}
