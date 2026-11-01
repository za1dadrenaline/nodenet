import { getProjects } from "@/lib/projects";
import ProjectsExplorer from "@/components/ProjectsExplorer";
import Cont from "@/components/cont";
import Footer from "@/components/footer";

export const metadata = {
  title: "Our Work: Websites We Designed & Built | NodeNet",
  description:
    "See the websites NodeNet has designed and built for local businesses, with what we did in design and backend for each project.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <main>
      <section className="relative overflow-hidden px-6 pb-20 pt-36">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,rgba(132,204,22,0.10),transparent_70%)]"
        />
        <div className="relative mx-auto mb-14 max-w-2xl text-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-pill border border-border px-4 py-2 font-mono text-xs tracking-wide">
            <span className="text-accent">●</span> OUR WORK
          </span>
          <h1 className="mb-5 font-heading text-4xl font-bold leading-tight md:text-5xl">
            What we built, and how.
          </h1>
          <p className="leading-relaxed text-text-muted">
            Every project shows what we designed, what we built behind the
            scenes, and where you can see it live.
          </p>
        </div>

        <ProjectsExplorer projects={projects} />
      </section>

      <Cont />
      <Footer />
    </main>
  );
}