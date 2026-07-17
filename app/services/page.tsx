

import Footer from "@/components/footer";



export const metadata = {
  title: "Web Design & Development Services | NodeNet",
  description:
    "Custom website design, full-stack web apps, landing pages, and UI/UX design for small businesses across India.",
};

export default function Services() {
  const services = [
    {
      number: "01",
      title: "Website Design",
      description:
        "Custom-designed, pixel-perfect websites built to convert visitors into inquiries.",
      points: [
        "Brand-aligned visual identity",
        "Conversion-focused layout (CRO)",
        "Mobile-first, tested on real devices",
        "Loads in under 2 seconds",
      ],
    },
    {
      number: "02",
      title: "Full-Stack Web Applications",
      description:
        "Booking systems, dashboards, dynamic content — built on Next.js + Supabase.",
      points: [
        "Custom booking / inquiry systems",
        "Database-backed dynamic content",
        "Secure, scalable architecture",
        "Real-time updates, no page reloads",
      ],
    },
    {
      number: "03",
      title: "High-Converting Landing Pages",
      description:
        "Single-purpose pages built to capture one action, fast.",
      points: [
        "Built and live in days, not weeks",
        "One clear CTA, zero distractions",
        "WhatsApp + form lead capture",
        "A/B-testable structure",
      ],
    },
    {
      number: "04",
      title: "UI/UX Design",
      description:
        "Figma-first design — you approve it before a single line of code is written.",
      points: [
        "Full Figma prototype before dev",
        "Unlimited revisions during design",
        "User-flow mapped for conversion",
        "Accessible, clean interface design",
      ],
    },
  ];

  return (
    <section id="services" className="px-6 py-20 scroll-mt-24 flex flex-col items-center text-center">
      <div className="max-w-2xl mx-auto md:mx-0">
        <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wide border border-border rounded-pill px-4 py-2 mb-6">
          <span className="text-accent">●</span> WHAT WE DO
        </span>

        <h2 className="font-heading font-bold text-3xl md:text-4xl leading-tight mb-5">
          Services that scale with your business.
        </h2>

        <p className="text-text-muted leading-relaxed mb-12">
          Everything you need to turn clicks into clients. We handle the
          technical heavy lifting so you can focus on running your business.
        </p>
      </div>


      <div className="flex flex-col gap-5 max-w-2xl mx-auto md:mx-0">
        {services.map((s) => (
          <div
            key={s.number}
            className="border border-border rounded-card p-6
                       transition-all duration-300 ease-out
                       hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40 hover:border-accent/40"
          >
            <span className="font-mono text-xs text-text-muted">
              {s.number}
            </span>
            <h3 className="font-heading font-bold text-lg mt-1 mb-2">
              {s.title}
            </h3>
            <p className="text-text-muted text-sm mb-4 leading-relaxed">
              {s.description}
            </p>
            <ul className="flex flex-col gap-2">
              {s.points.map((point, j) => (
                <li
                  key={j}
                  className="flex items-center gap-2 text-xs text-text-secondary"
                >
                  <span className="text-accent">✓</span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Footer />
    </section>
  );
}