import Footer from "@/components/footer";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/lib/services";

export const metadata = {
  title: "Web Design, Web Apps, Landing Pages & SEO Services | NodeNet",
  description:
    "Custom website design, full-stack web apps, landing pages, and SEO & AIO for small businesses across India.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <section
        id="services"
        className="relative px-6 py-20 scroll-mt-24 text-center overflow-hidden"
      >
        {/* soft top glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,rgba(132,204,22,0.10),transparent_70%)]"
        />

        <div className="relative max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wide border border-border rounded-pill px-4 py-2 mb-6">
            <span className="text-accent">●</span> WHAT WE DO
          </span>

          <h2 className="font-heading font-bold text-3xl md:text-4xl leading-tight mb-5">
            Services that scale with your business.
          </h2>

          <p className="text-text-muted leading-relaxed mb-14">
            Everything you need to turn clicks into clients. We handle the
            technical heavy lifting so you can focus on running your business.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
          {services.map((s) => (
            <ServiceCard key={s.slug} s={s} />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}