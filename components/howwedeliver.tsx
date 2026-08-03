"use client";

import { useState } from "react";
import { IconSearch, IconPalette, IconCode, IconRocket } from "@tabler/icons-react";

const steps = [
  {
    id: 1,
    icon: IconSearch,
    title: "Discovery & Strategy",
    description:
      "No coding yet. We learn about your business, your customers, and what makes you different.",
    image: "/images/step-1.png",
  },
  {
    id: 2,
    icon: IconPalette,
    title: "Custom Design",
    description:
      "You get a full Figma prototype. You see and approve it before we write a single line of code.",
    image: "/images/step-2.png",
  },
  {
    id: 3,
    icon: IconCode,
    title: "Development",
    description:
      "We turn the design into fast, clean code with Next.js. Responsive, SEO-ready, built to load instantly.",
    image: "/images/step-3.png",
  },
  {
    id: 4,
    icon: IconRocket,
    title: "Launch & Grow",
    description:
      "We deploy to a global CDN via Vercel. It goes live, and leads start hitting your inbox.",
    image: "/images/step-4.png",
  },
];

export default function HowWeDeliver() {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <section id="process" className="px-6 py-20 scroll-mt-24">
      <div className="flex justify-center mb-10">
      <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wide bg-surface/80 border border-border rounded-pill px-4 py-2">
        <span className="text-accent">●</span> HOW WE DELIVER
      </span>
      </div>
      <div className="grid md:grid-cols-2 gap-10 mt-8 items-start max-w-5xl mx-auto">
        {/* Left: steps */}
        <div className="relative flex flex-col gap-8">
          <div className="absolute left-5 top-2 bottom-2 w-px bg-border" />

          {steps.map((step) => {
            const Icon = step.icon;
            const isActive = activeStep === step.id;
            return (
              <div
                key={step.id}
                onMouseEnter={() => setActiveStep(step.id)}
                className="relative flex gap-4 cursor-pointer z-10"
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${
                    isActive
                      ? "bg-accent text-black"
                      : "bg-surface border border-border text-text-muted"
                  }`}
                >
                  <Icon size={18} />
                </div>
                <div>
                  <span className="font-mono text-xs text-text-muted">
                    STEP 0{step.id}
                  </span>
                  <h4
                    className={`font-heading font-bold text-lg mt-1 mb-1 transition-colors duration-300 ${
                      isActive ? "text-white" : "text-text-secondary"
                    }`}
                  >
                    {step.title}
                  </h4>
                  <p className="text-text-muted text-sm leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: stacked images, crossfade on active step */}
      
      <div className="hidden md:block relative w-full aspect-[3/2] rounded-card overflow-hidden border border-border">
          {steps.map((step) => (
            <img
              key={step.id}
              src={step.image}
              alt={step.title}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                activeStep === step.id ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}