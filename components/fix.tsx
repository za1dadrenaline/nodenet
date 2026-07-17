"use client";

import { motion } from "framer-motion";

export default function Fix() {
  const fixes = [
    "Custom-coded, not templated",
    "WhatsApp + form lead capture built in",
    "Loads under 2 seconds",
    "Mobile-first, every screen tested",
    "Clear path from visitor to inquiry",
  ];

  return (



    <section className="px-6 py-20 text-center">
      <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wide border border-border rounded-pill px-4 py-2 mb-6">
        <span className="text-accent">●</span> The Fix
      </span>

      <h2 className="font-heading font-bold text-3xl md:text-4xl leading-tight mb-10">
        A website that actually sells.
      </h2>
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-100px" }}
  transition={{ duration: 0.5 }}
>
  {/* section content */}

      <div className="flex flex-col gap-4 max-w-xl mx-auto">
        {fixes.map((text, i) => (
          <div
            key={i}
            className="flex items-center gap-3 border border-accent/40 rounded-card px-5 py-4 text-left
                       transition-all duration-300 ease-out
                       hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40 hover:border-accent"
          >
            <span className="text-accent font-bold">✓</span>
            <span className="text-sm font-semibold">{text}</span>
          </div>
        ))}
      </div>
      </motion.div>
    </section>
  );
}