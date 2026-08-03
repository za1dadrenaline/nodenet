"use client";

import { motion } from "framer-motion";
import { X, CircleCheck } from "lucide-react";

const PROBLEMS = [
  "Generic templates that look like everyone else's.",
  "Slow on mobile devices, losing 50% of traffic instantly.",
  "No lead capture or clear path for a customer to buy.",
];


const FIXES = [
  "Custom-coded, high-performance architecture.",
  "WhatsApp + Form lead capture integrated directly.",
  "Loads under 2 seconds. Google loves it, users love it.",
];

export default function Problem() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
        {/* Problem — slides in from the left */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="rounded-card border border-border bg-white/[0.02] p-6"
        >
          <span className="mb-6 inline-flex items-center gap-2 font-mono text-xs tracking-wide text-rose-400">
            <span>●</span> THE PROBLEM
          </span>

          
          <h2 
          className="font-heading text-2xl font-bold leading-tight md:text-3xl">
            Most business websites are{" "}
            <span className="text-rose-400">dead weight.</span>
          </h2>

          <p className="text-text-secondary mb-8 mt-4 leading-relaxed">
            You paid for a website. It's live. It looks fine. But it's not
            bringing you a single customer—because it was never built to.
          </p>

          <ul className="space-y-3">
            {PROBLEMS.map((point) => (
              <li key={point} className="flex items-start gap-3  text-sm ">
                <X size={16} className="mt-0.5 shrink-0 text-rose-400" />
                <span className="text-text-secondary">{point}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="rounded-card border border-accent/40 bg-white/[0.02] p-6"
                  style={{ boxShadow: "0 0 40px rgba(132,204,22,0.12)" }}
                >
                  <span className="mb-6 inline-flex items-center gap-2 font-mono text-xs tracking-wide text-accent">
                    <span>●</span> THE FIX
                  </span>
        
                  <h2 
                  className="font-heading text-2xl font-bold leading-tight md:text-3xl">
                    A website that <span className="text-accent">actually sells.</span>
                  </h2>
        
                  <p className="text-text-secondary mb-8 mt-4 leading-relaxed">
                    We focus on the ROI. Every line of code and every pixel is
                    designed with one goal: conversion.
                  </p>
        
                  <ul className="space-y-3">
                    {FIXES.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm">
                        <CircleCheck size={16} className="mt-0.5 shrink-0 text-accent" />
                        <span className="text-text-secondary">{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
        </div>
        </section>
  )
}