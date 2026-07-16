"use client";
import { motion } from "framer-motion";
import { IconArrowRight } from "@tabler/icons-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 py-20 sm:py-24">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(circle at 25% 40%, rgba(59,90,180,0.25), transparent 45%), radial-gradient(circle at 75% 45%, rgba(200,120,60,0.25), transparent 50%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative mx-auto max-w-3xl text-center"
      >
        <span className="flex items-center gap-2 font-mono text-xs tracking-wide bg-surface/80 border border-border rounded-pill px-4 py-2 mb-6 w-fit mx-auto">
          <span className="text-accent">●</span> 2+ websites launched
        </span>

        <h1 className="font-heading font-bold text-4xl md:text-5xl leading-tight max-w-2xl mb-5 mx-auto">
          Your website should close deals. Not just exist.
        </h1>

        <p className="text-text-muted text-sm md:text-base max-w-lg mb-8 leading-relaxed mx-auto">
          We build fast, custom websites for small businesses engineered to
          turn visitors into paying customers. No templates. No bloated
          WordPress. Just code that works.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-6 justify-center">
          
            <a href="/contact"
            className="flex items-center justify-center gap-2 bg-accent text-black font-semibold text-sm px-6 py-3 rounded-pill transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-accent/30"
          >
            Get a Free Quote <IconArrowRight size={16} />
          </a>
          
            <a href="/#projects"
            className="flex items-center justify-center gap-2 bg-white/10 text-white font-medium text-sm px-6 py-3 rounded-pill transition-all duration-200 hover:scale-105 hover:bg-white/20"
          >
            See Our Work
          </a>
        </div>

        <p className="text-text-muted text-xs">
          Trusted by clinics, gyms, and local businesses across India
        </p>
      </motion.div>
    </section>
  );
}