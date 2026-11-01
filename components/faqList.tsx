import type { Faq } from "@/lib/services";

// Server component. Uses native <details> so it needs no client JS.
export default function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="flex flex-col gap-3 max-w-3xl mx-auto">
      {faqs.map((f) => (
        <details
          key={f.q}
          className="group rounded-card border border-border bg-surface/60 px-6 py-5 open:bg-surface transition-colors"
        >
          <summary className="flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden font-heading font-bold text-base">
            {f.q}
            <span
              aria-hidden
              className="flex-shrink-0 w-7 h-7 rounded-full border border-border flex items-center justify-center text-accent transition-transform duration-300 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 text-text-muted text-sm leading-relaxed">{f.a}</p>
        </details>
      ))}
    </div>
  );
}