"use client";

import { useMemo, useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import { prettyCategory, type Project } from "@/lib/projects";

// Filter pills + detailed project cards
export default function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState("all");

  const categories = useMemo(
    () => Array.from(new Set(projects.map((p) => p.category).filter(Boolean))) as string[],
    [projects]
  );

  const shown = active === "all" ? projects : projects.filter((p) => p.category === active);

  const pill = (isActive: boolean) =>
    `rounded-pill border px-4 py-2 font-mono text-xs tracking-wide transition-colors ${
      isActive
        ? "border-accent bg-accent text-black"
        : "border-border text-text-muted hover:border-accent/50 hover:text-white"
    }`;

  return (
    <div className="mx-auto max-w-6xl">
      {categories.length > 1 && (
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          <button type="button" onClick={() => setActive("all")} className={pill(active === "all")}>
            ALL
          </button>
          {categories.map((c) => (
            <button key={c} type="button" onClick={() => setActive(c)} className={pill(active === c)}>
              {prettyCategory(c)}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-col gap-6">
        {shown.map((p, i) => (
          <ProjectCard key={p._id} p={p} index={i} />
        ))}
        {shown.length === 0 && (
          <p className="text-center text-sm text-text-muted">No projects here yet.</p>
        )}
      </div>
    </div>
  );
}