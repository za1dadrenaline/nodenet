import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import { getProjects, prettyCategory } from "@/lib/projects";
import ProjectCarousel from "@/components/ProjectCarousel";

const MAX_ON_HOME = 6;

export default async function Portfolio() {
  const all = await getProjects();
  const projects = all.slice(0, MAX_ON_HOME);

  return (
    <section id="projects" className="px-6 py-20 scroll-mt-24">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <span className="mb-6 inline-flex items-center gap-2 rounded-pill border border-border px-4 py-2 font-mono text-xs tracking-wide">
          <span className="text-accent">●</span> OUR WORK
        </span>
        <h2 className="mb-5 font-heading text-3xl font-bold leading-tight md:text-4xl">
          Proof that we deliver results.
        </h2>
        <p className="leading-relaxed text-text-muted">
          We don&apos;t just design pretty websites. We build digital assets
          that get our clients more leads, bookings, and revenue.
        </p>
      </div>

      <div className="mx-auto max-w-6xl">
        {projects.length === 0 ? (
          <p className="text-center text-sm text-text-muted">
            Projects coming soon — check back shortly.
          </p>
        ) : (
          <ProjectCarousel>
            {projects.map((p) => (
              <div
                key={p._id}
                className="group relative w-[300px] shrink-0 snap-start rounded-card border border-border bg-surface/40 p-4 md:w-[360px]
                           transition-all duration-500 ease-out hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-black/50"
              >
                <Link href={`/projects#${p._id}`} className="block">
                  <div className="flex flex-wrap gap-2 pr-12">
                    {p.category && (
                      <span className="rounded-pill border border-border px-2.5 py-1 font-mono text-[10px] tracking-wide text-text-muted">
                        {prettyCategory(p.category)}
                      </span>
                    )}
                    {p.kind && (
                      <span className="rounded-pill border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[10px] text-accent">
                        {p.kind}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-heading text-lg font-bold">{p.title}</h3>

                  <div className="mt-4 aspect-[16/10] overflow-hidden rounded-xl border border-border bg-surface">
                    {p.imageUrl && (
                      <img
                        src={p.imageUrl}
                        alt={`${p.title} website preview`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    )}
                  </div>

                  {p.resultLine && (
                    <p className="mt-4 line-clamp-2 text-xs leading-relaxed text-text-muted">
                      {p.resultLine}
                    </p>
                  )}
                </Link>

                {/* arrow: opens the live site */}
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${p.title} live`}
                    className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-accent text-black transition-transform duration-300 hover:rotate-45"
                  >
                    <IconArrowUpRight size={18} />
                  </a>
                )}
              </div>
            ))}
          </ProjectCarousel>
        )}

        <div className="mt-10 flex justify-center">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-4 rounded-pill border border-border bg-black/30 py-1.5 pl-6 pr-1.5 text-sm text-white transition-colors hover:border-accent/50"
          >
            View all work
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-black">
              <IconArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:rotate-45"
              />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}