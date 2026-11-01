"use client";

import Link from "next/link";
import {
  IconLayout2,
  IconDatabase,
  IconBolt,
  IconSearch,
  IconArrowUpRight,
} from "@tabler/icons-react";
import type { Service } from "@/lib/services";

const icons = {
  "website-design": IconLayout2,
  "web-applications": IconDatabase,
  "landing-pages": IconBolt,
  "seo-aio": IconSearch,
} as const;

export default function ServiceCard({ s }: { s: Service }) {
  const Icon = icons[s.slug as keyof typeof icons] ?? IconLayout2;

  // Move the spotlight with the cursor (CSS variables, no re-render)
  function onMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  }

  return (
    <Link
      href={`/services/${s.slug}`}
      onMouseMove={onMove}
      className="group relative flex flex-col overflow-hidden rounded-card border border-border bg-surface/40 p-7 text-left
                 transition-all duration-500 ease-out
                 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-2xl hover:shadow-black/60"
    >
      {/* cursor spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--x, 50%) var(--y, 0%), rgba(132,204,22,0.16), transparent 60%)",
        }}
      />

      {/* big faded number */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-2 -top-4 select-none font-heading text-[8rem] font-bold leading-none text-white/[0.04] transition-colors duration-500 group-hover:text-accent/15"
      >
        {s.number}
      </span>

      <div className="relative z-10 flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-black">
          <Icon size={22} stroke={1.75} />
        </div>
        <span className="rounded-pill border border-border bg-black/30 px-3 py-1 font-mono text-[11px] text-text-muted">
          {s.startingAt ? `From ₹${s.startingAt.price}` : "Custom quote"}
        </span>
      </div>

      <h3 className="relative z-10 mt-8 font-heading text-xl font-bold">
        {s.title}
      </h3>
      <p className="relative z-10 mt-2 text-sm leading-relaxed text-text-muted">
        {s.description}
      </p>

      <ul className="relative z-10 mt-6 flex flex-col gap-2.5 border-t border-border pt-6">
        {s.points.map((p) => (
          <li
            key={p}
            className="flex items-center gap-2.5 text-xs text-text-secondary"
          >
            <span className="text-accent">✓</span>
            {p}
          </li>
        ))}
      </ul>

      <div className="relative z-10 mt-8 flex items-center justify-between">
        <span className="font-mono text-xs text-text-muted transition-colors duration-300 group-hover:text-white">
          Explore {s.title.toLowerCase()}
        </span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-white transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-black">
          <IconArrowUpRight size={18} />
        </span>
      </div>
    </Link>
  );
}