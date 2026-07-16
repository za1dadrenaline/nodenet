// components/PricingTeaser.tsx
import Link from "next/link";

const tiers = [
  { name: "Starter", price: "₹9,999" },
  { name: "Growth", price: "₹19,999" },
  { name: "Pro", price: "₹29,999" },
];

export default function PricingTeaser() {
  return (
    <section className="bg-[#0D1117] py-20 px-6 text-center">
      <h2 className="text-3xl font-bold text-white mb-2">Simple, transparent pricing</h2>
      <p className="text-gray-400 mb-10">No hidden fees. Pick what fits your business.</p>

      <div className="flex flex-wrap justify-center gap-6 mb-10">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className="border border-gray-700 rounded-xl px-8 py-6 min-w-[180px]"
          >
            <p className="text-lime-400 font-mono text-sm">{tier.name}</p>
            <p className="text-white text-2xl font-bold mt-2">{tier.price}</p>
          </div>
        ))}
      </div>

      <Link
        href="/pricing"
        className="inline-block bg-[#84CC16] text-[#0D1117] font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition"
      >
        See full pricing & what's included →
      </Link>
    </section>
  );
}