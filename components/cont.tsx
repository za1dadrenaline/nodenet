
// components/Hero.tsx
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-[#0D1117] px-6 py-20 sm:py-24">
      {/* subtle grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-[#84CC16] uppercase">
          NodeNet · Web Design & Development
        </p>

        <h1 className="font-serif text-3xl leading-tight text-white sm:text-4xl md:text-5xl">
          A website that actually
          <br />
          brings you customers.
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-sm text-white/50 sm:text-base">
          We design and build fast, professional websites for clinics, gyms,
          restaurants, and local businesses — built to convert visitors into
          calls, bookings, and orders.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          
<a
  href="/contact"
  className="group inline-flex items-center gap-6 rounded-full bg-[#84CC16] py-2 pl-7 pr-2 text-lg font-medium text-white transition-all duration-300"
>
  <span>Start a project</span>

  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#111114] transition-transform duration-500 ease-out group-hover:rotate-45">
    <ArrowUpRight size={24} strokeWidth={2} />
  </span>
</a>
          <a
            href="https://wa.me/919343952413?text=Hi%2C%20I%27m%20interested%20in%20a%20website%20for%20my%20business"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Us
          </a>
        </div>

        <p className="mt-6 text-xs text-white/30">
          Free consultation · No obligation · Reply within 24 hours
        </p>
      </div>
    </section>
  );
}