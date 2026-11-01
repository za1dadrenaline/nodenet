"use client";

import { useRef } from "react";
import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";

// Horizontal scroll-snap row with prev/next buttons.
export default function ProjectCarousel({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) =>
    ref.current?.scrollBy({ left: dir * 380, behavior: "smooth" });

  const btn =
    "flex h-10 w-10 items-center justify-center rounded-full border border-border text-white transition-colors hover:border-accent hover:bg-accent hover:text-black";

  return (
    <div>
      <div
        ref={ref}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      <div className="mt-6 flex items-center justify-center gap-3">
        <button type="button" aria-label="Previous projects" onClick={() => scroll(-1)} className={btn}>
          <IconArrowLeft size={18} />
        </button>
        <button type="button" aria-label="Next projects" onClick={() => scroll(1)} className={btn}>
          <IconArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}