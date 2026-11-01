import { IconArrowUpRight } from "@tabler/icons-react";
import { prettyCategory, type Project } from "@/lib/projects";

function host(url?: string) {
  if (!url) return "preview";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function Block({ label, items }: { label: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <div className="rounded-xl border border-border bg-black/30 p-4">
      <span className="font-mono text-[11px] tracking-wide text-accent">{label}</span>
      <ul className="mt-3 flex flex-col gap-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-xs leading-relaxed text-text-secondary">
            <span className="text-accent">✓</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Detailed card used on the /projects page
export default function ProjectCard({ p, index }: { p: Project; index: number }) {
  const hasBlocks = !!(p.designWork?.length || p.backendWork?.length);

  return (
    <article
      id={p._id}
      className="group scroll-mt-28 grid gap-8 rounded-card border border-border bg-surface/40 p-5 md:p-6 lg:grid-cols-[1.1fr_1fr]
                 transition-all duration-500 ease-out hover:border-accent/40 hover:shadow-2xl hover:shadow-black/60"
    >
      <div className="self-start overflow-hidden rounded-xl border border-border bg-black">
        <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="ml-3 truncate rounded-pill bg-white/5 px-3 py-1 font-mono text-[11px] text-text-muted">
            {host(p.link)}
          </span>
        </div>
        <div className="aspect-[16/10] overflow-hidden bg-surface">
          {p.imageUrl && (
            <img
              src={p.imageUrl}
              alt={`${p.title} website preview`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          )}
        </div>
      </div>

      <div className="flex flex-col text-left">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-text-muted">0{index + 1}</span>
          {p.kind && (
            <span className="rounded-pill border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] text-accent">
              {p.kind}
            </span>
          )}
          {p.category && (
            <span className="rounded-pill border border-border px-3 py-1 font-mono text-[11px] text-text-muted">
              {prettyCategory(p.category)}
            </span>
          )}
        </div>

        <h3 className="mt-4 font-heading text-2xl font-bold">{p.title}</h3>
        {p.description && (
          <p className="mt-2 text-sm leading-relaxed text-text-muted">{p.description}</p>
        )}

        {hasBlocks && (
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Block label="DESIGN" items={p.designWork} />
            <Block label="BACKEND" items={p.backendWork} />
          </div>
        )}

        {p.resultLine && (
          <p className="mt-5 border-l-2 border-accent pl-4 text-sm text-white">
            <span className="mb-1 block font-mono text-[11px] text-accent">OUTCOME</span>
            {p.resultLine}
          </p>
        )}

        {!!p.tags?.length && (
          <div className="mt-6 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span
                key={t}
                className="rounded-pill border border-border px-3 py-1 font-mono text-[11px] text-text-secondary"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {p.link && (
          <a
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn mt-8 inline-flex w-fit items-center gap-4 rounded-pill bg-accent py-1.5 pl-6 pr-1.5 text-sm font-medium text-black transition-colors hover:bg-accent-hover"
          >
            Visit live site
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111] text-white">
              <IconArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover/btn:rotate-45"
              />
            </span>
          </a>
        )}
      </div>
    </article>
  );
}