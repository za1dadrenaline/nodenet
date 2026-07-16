export default function Hero() {
  return (
    <section className="relative min-h-[600px] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      {/* Radial gradient background */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(circle at 25% 40%, rgba(59,90,180,0.25), transparent 45%), radial-gradient(circle at 75% 45%, rgba(200,120,60,0.25), transparent 50%)",
        }}
      />

      <span className="flex items-center gap-2 font-mono text-xs tracking-wide bg-surface/80 border border-border rounded-pill px-4 py-2 mb-6">
        <span className="text-accent">●</span> 2+ websites launched
      </span>

      <h1 className="font-heading font-bold text-4xl md:text-5xl leading-tight max-w-2xl mb-5">
        Your website should close deals. Not just exist.
      </h1>

      <p className="text-text-muted text-sm md:text-base max-w-lg mb-8 leading-relaxed">
        We build fast, custom websites for small businesses engineered to
        turn visitors into paying customers. No templates. No bloated
        WordPress. Just code that works.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <button className="flex items-center gap-2 bg-surface border border-border text-white font-medium text-sm px-6 py-3 rounded-pill hover:border-accent transition-colors">
          Get a Free Quote <span>→</span>
        </button>
        <button className="bg-white/10 text-white font-medium text-sm px-6 py-3 rounded-pill hover:bg-white/20 transition-colors">
          See Our Work
        </button>
      </div>

      <p className="text-text-muted text-xs">
        Trusted by clinics, gyms, and local businesses across India
      </p>
    </section>
  );
}