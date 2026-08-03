"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const VERTICALS = ["clinics", "gyms", "restaurants", "auto shops", "solar companies"];

function useCanPlayVideo() {
  const [canPlay, setCanPlay] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmallScreen = window.matchMedia("(max-width: 768px)").matches;

    // navigator.connection is Chrome/Android only — treat as "unknown" elsewhere, not as "bad"
    const conn = (navigator as any).connection;
    const saveData = conn?.saveData === true;
    const slowType = conn?.effectiveType && ["slow-2g", "2g", "3g"].includes(conn.effectiveType);

    setCanPlay(!reducedMotion && !isSmallScreen && !saveData && !slowType);
  }, []);

  return canPlay;
}

export default function NodeNetHero() {
  const [index, setIndex] = useState(0);
  const canPlayVideo = useCanPlayVideo();
  const videoRef = useRef<HTMLVideoElement>(null)
    const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % VERTICALS.length), 2200);
    return () => clearInterval(id);
  }, []);


useEffect(() => {
    if (!canPlayVideo || !videoRef.current) return;
    const el = videoRef.current;
    const attemptPlay = () => {
  el.play().catch((err) => {
    console.warn("Hero video autoplay blocked:", err); // add this line
    setVideoFailed(true);
  });
};
    attemptPlay();
    // Retry if the tab was backgrounded during load and becomes visible again
    document.addEventListener("visibilitychange", attemptPlay);
    return () => document.removeEventListener("visibilitychange", attemptPlay);
  }, [canPlayVideo]);

  return (
    <section className="relative overflow-hidden bg-[#0D1117] px-6 py-24 md:py-32">
      {/* Background layer */}
      <div className="absolute inset-0 z-0">
        {canPlayVideo ? (
          <video
            className="h-full w-full object-cover opacity-80"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/hero-poster.jpg"
          >
           
            <source src="/hero-loop.mp4" type="video/mp4" />
          </video>
        ) : (
          // Mobile / slow connection / reduced-motion: static frame, no video request at all
          <img
            src="/hero-poster.jpg"
            alt=""
            className="h-full w-full object-cover opacity-80"
          />
        )}
        {/* Overlay: keeps text legible, ties the scene back to the brand's dark/lime palette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(13,17,23,0.55) 0%, rgba(13,17,23,0.85) 60%, #0D1117 100%)",
          }}
        />
      </div>

      {/* Foreground content */}
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-lime-400/20 bg-lime-400/5 px-3 py-1 font-mono text-xs uppercase tracking-widest text-lime-400/80">
          <span className="h-1.5 w-1.5 rounded-full bg-lime-400" />
          NodeNet Studio — India
        </div>

        <h1
          className="text-4xl leading-[1.1] text-[#F3F4F0] sm:text-5xl md:text-6xl"
          style={{ fontFamily: "Fraunces, serif" }}
        >
          Websites that turn
          <br />
          <span className="relative inline-block h-[1.1em] overflow-hidden align-bottom">
            <AnimatePresence mode="wait">
              <motion.span
                key={VERTICALS[index]}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="inline-block italic text-lime-400"
              >
                {VERTICALS[index]}
              </motion.span>
            </AnimatePresence>
          </span>
          <br />
          into customers.
        </h1>

        <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-slate-400">
          We design and build fast, conversion-focused sites for local businesses,
          not templates, not page builders.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-lime-400 px-6 py-3 font-medium text-[#0D1117] transition hover:bg-lime-300"
          >
            Get a Quote
            <ArrowUpRight size={16} />
          </a>
          <a
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3 font-medium text-slate-200 transition hover:border-white/30"
          >
            See Our Work
          </a>
        </div>
      </div>
    </section>
  );
}
