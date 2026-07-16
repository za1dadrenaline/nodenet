import { sanityClient, urlFor } from "@/lib/sanity";

interface Project {
  _id: string;
  title: string;
  thumbnail: any;
  category: string;
  resultLine: string;
  link?: string;
}

async function getProjects(): Promise<Project[]> {
  return sanityClient.fetch(
    `*[_type == "project"] | order(_createdAt desc)`
  );
}

export default async function Portfolio() {
  const projects = await getProjects();

  return (
    <section id="projects" className="px-6 py-20 scroll-mt-24 flex flex-col items-center text-center">
      <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wide border border-border rounded-pill px-4 py-2 mb-6">
        <span className="text-accent">●</span> OUR WORK
      </span>

      <h2 className="font-heading font-bold text-3xl md:text-4xl leading-tight mb-4">
        Proof that we deliver results.
      </h2>

      <p className="text-text-muted max-w-lg mb-12 leading-relaxed">
        We don't just design pretty websites. We build digital assets that
        get our clients more leads, bookings, and revenue.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        {projects.length === 0 && (
          <p className="text-text-muted text-sm">
            Projects coming soon — check back shortly.
          </p>
        )}

        {projects.map((p) => (
          <div
            key={p._id}
            className="border border-border rounded-card overflow-hidden
                       transition-all duration-300 ease-out
                       hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40 hover:border-accent/40"
          >
            {p.thumbnail && (
              <img
                src={urlFor(p.thumbnail).width(600).height(360).url()}
                alt={p.title}
                className="w-full h-48 object-cover"
              />
            )}
            <div className="p-5">
              {p.category && (
                <span className="font-mono text-[10px] tracking-wide border border-border rounded-pill px-2.5 py-1">
                  {p.category.replace("-", " ").toUpperCase()}
                </span>
              )}
              <h3 className="font-heading font-bold text-lg mt-3 mb-1">
                {p.title}
              </h3>
              <p className="text-text-muted text-sm">{p.resultLine}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}