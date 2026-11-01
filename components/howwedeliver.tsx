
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
  const [activeStep, setActiveStep] = useState<number | null>(null);
 
  return (
    <section id="process" className="px-6 py-20 scroll-mt-24">
      <div className="flex justify-center mb-10">
        <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wide bg-surface/80 border border-border rounded-pill px-4 py-2">
          <span className="text-accent">●</span> HOW WE DELIVER
        </span>
      </div>
 
      <div
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto"
        onMouseLeave={() => setActiveStep(null)}
      >
        {steps.map((step) => {
          const Icon = step.icon;
          const isActive = activeStep === step.id;
          const isDimmed = activeStep !== null && !isActive;
 
          return (
            <div
              key={step.id}
              tabIndex={0}
              onMouseEnter={() => setActiveStep(step.id)}
              onFocus={() => setActiveStep(step.id)}
              onClick={() => setActiveStep(step.id)} // touch devices
              className={`relative h-[440px] overflow-hidden rounded-card border cursor-pointer outline-none
                transition-all duration-500 ease-out
                ${
                  isActive
                    ? "bg-accent border-accent text-black"
                    : "bg-surface border-border text-white"
                }
                ${isDimmed ? "opacity-60" : "opacity-100"}`}
            >
              {/* big faded number in the background */}
              <span
                className={`pointer-events-none absolute -top-2 right-4 font-heading font-bold text-8xl leading-none select-none transition-colors duration-500 ${
                  isActive ? "text-black/10" : "text-white/[0.04]"
                }`}
              >
                0{step.id}
              </span>
 
              {/* text */}
              <div className="relative z-10 p-6">
                <Icon
                  size={20}
                  className={`transition-colors duration-500 ${
                    isActive ? "text-black" : "text-text-muted"
                  }`}
                />
                <h4 className="font-heading font-bold text-xl mt-5 mb-2">
                  {step.title}
                </h4>
                <p
                  className={`text-sm leading-relaxed transition-colors duration-500 ${
                    isActive ? "text-black/75" : "text-text-muted"
                  }`}
                >
                  {step.description}
                </p>
              </div>
 
              {/* preview: cropped by the card bottom, slides up on hover */}
              <div
                className={`absolute inset-x-4 bottom-0 transition-transform duration-500 ease-out ${
                  isActive ? "translate-y-3" : "translate-y-[38%]"
                }`}
              >
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full aspect-[3/2] object-cover rounded-t-xl border border-b-0 border-border shadow-2xl"
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}