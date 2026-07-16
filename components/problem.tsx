import { IconX, IconChartBar, IconAlertTriangle } from "@tabler/icons-react";

export default function Problem() {


const problems = [
  {
    icon: IconX,
    iconBg: "bg-red-500/20 text-red-500",
    points: ["Generic template", "Slow on mobile"],
  },
  {
    icon: IconChartBar,
    iconBg: "bg-orange-500/20 text-orange-400",
    points: ["No lead capture", "No clear CTA"],
  },
  {
    icon: IconAlertTriangle,
    iconBg: "bg-yellow-500/20 text-yellow-400",
    points: ["Built on WordPress", "Breaks constantly"],
  },
];

  return (
    <section className="px-6 py-20 text-center">
      <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wide border border-border rounded-pill px-4 py-2 mb-6">
        <span className="text-accent">●</span> THE PROBLEM
      </span>

      <h2 className="font-heading font-bold text-3xl md:text-4xl leading-tight mb-5">
        Most business websites are
        <br />
        dead weight.
      </h2>

      <p className="text-text-secondary max-w-xl mx-auto mb-12 leading-relaxed">
        You paid for a website. It's live. It looks fine. But it's not
        bringing you a single customer—because it was never built to.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
        {problems.map((p, i) => (
          <div
            key={i}
            className="border border-border rounded-card p-5 text-left cursor-default
                       transition-all duration-300 ease-out
                       hover:-translate-y-2 hover:shadow-xl hover:shadow-black/40 hover:border-accent/40"
          >
            <span className={`inline-flex items-center justify-center w-8 h-8 rounded-md mb-4 ${p.iconBg}`}>
  <p.icon size={18} />
</span>
        
            <ul className="space-y-2">
              {p.points.map((point, j) => (
                <li key={j} className="flex items-center gap-2 text-sm font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}