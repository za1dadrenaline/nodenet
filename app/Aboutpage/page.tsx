
import SkillsMarquee from "@/components/SkillsMarquee";
import { Zap, Users, Code2, ArrowUpRight } from "lucide-react";
import Footer from "@/components/footer";
import { pageMetadata } from "@/lib/seo";
import { pages } from "@/lib/pages";

export const metadata = pageMetadata(pages.about);

// ── Fill these in with real info before shipping ──
const FOUNDER_NAME = "ZAID KHAN";
const FOUNDER_BIO =
  "I'm a full-stack developer and the founder of NodeNet. I build fast, conversion-focused websites that help local businesses grow.";
const TURNAROUND_CLAIM = " Most sites are done in 7-9 days.";
// ────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <main className="bg-[#0D1117] text-[#F3F4F0]">
      {/* Intro */}
      <section className="mx-auto max-w-3xl px-6 pb-16 pt-40 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-lime-400/20 bg-lime-400/5 px-3 py-1 font-mono text-xs uppercase tracking-widest text-lime-400/80">
          <span className="h-1.5 w-1.5 rounded-full bg-lime-400" />
          About NodeNet
        </div>
        <h1
          className="text-4xl leading-tight sm:text-5xl"
          style={{ fontFamily: "Fraunces, serif" }}
        >
          We don't sell websites.
          <br />
          We sell customers.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400">
          NodeNet builds fast, conversion-first websites for local Indian
          businesses — clinics, gyms, restaurants, auto shops, solar
          companies. No recycled templates, no bloated retainers, no jargon.
        </p>
      </section>

      {/* Problem + differentiators */}
      <section className="mx-auto grid max-w-5xl gap-12 px-6 py-16 md:grid-cols-2">
        <div>
          <h2
            className="mb-2 text-2xl"
            style={{ fontFamily: "Fraunces, serif" }}
          >
            Most local businesses get the same deal
          </h2>
          <div className="mb-5 h-px w-10 bg-lime-400/40" />
          <p className="mb-4 text-slate-400 leading-relaxed">
            A cheap WordPress template, a designer who's never met your
            customers, and a site that looks fine but doesn't book a single
            appointment. It sits there. It doesn't rank. Nobody updates it.
          </p>
          <p className="text-slate-400 leading-relaxed">
            NodeNet exists because that gap is fixable — a site can look
            sharp <em className="text-slate-300 not-italic">and</em> actually
            bring in leads, if someone builds it with your business in mind
            instead of a template library.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <p className="mb-5 font-mono text-xs uppercase tracking-widest text-lime-400/70">
            How it's different
          </p>
          <div className="space-y-5">
            <Differentiator
              icon={<Users size={16} />}
              title="Direct access"
              body="You talk to the person actually building your site — no account manager in between."
            />
            <Differentiator
              icon={<Code2 size={16} />}
              title="Modern stack"
              body="Next.js and Vercel by default. Fast on a slow connection, not just on a demo reel."
            />
            <Differentiator
              icon={<Zap size={16} />}
              title="Small scope, fast turnaround"
              body={`Focused builds, ${TURNAROUND_CLAIM}.`}
            />
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="mb-8 text-2xl" style={{ fontFamily: "Fraunces, serif" }}>
          Who's building it.
        </h2>
        <div className="max-w-md rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-lime-400/10 font-mono text-lime-400">
            {FOUNDER_NAME.charAt(0) === "[" ? "N" : FOUNDER_NAME.charAt(0)}
          </div>
          <p className="font-medium">{FOUNDER_NAME}</p>
          <p className="mb-3 font-mono text-xs uppercase tracking-wide text-slate-500">
            Founder &amp; Developer
          </p>
          <p className="text-sm leading-relaxed text-slate-400">{FOUNDER_BIO}</p>
        </div>
      </section>

<SkillsMarquee />


      {/* Principles */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="mb-8 text-2xl" style={{ fontFamily: "Fraunces, serif" }}>
          What guides the work.
        </h2>
        <div className="grid gap-6 sm:grid-cols-3">
          <Principle
            title="Built for leads, not looks"
            body="A pretty site that doesn't convert is a expensive brochure. Every page has a job."
          />
          <Principle
            title="No middlemen"
            body="You reach the builder directly. Fewer handoffs, fewer misunderstandings, faster fixes."
          />
          <Principle
            title="Plain pricing"
            body="You'll know what you're paying for and why — no vague retainers, no surprise line items."
          />
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-6 pb-24">
        <div className="rounded-3xl border border-lime-400/10 bg-gradient-to-b from-white/[0.03] to-transparent px-8 py-16 text-center">
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-lime-400/70">
            Ready to grow?
          </p>
          <h3
            className="mx-auto max-w-xl text-3xl leading-tight sm:text-4xl"
            style={{ fontFamily: "Fraunces, serif" }}
          >
            Your competitors already have a better website.
          </h3>
          <p className="mx-auto mt-4 max-w-md text-slate-400">
            Every week without one is a week of leads going somewhere else.
          </p>
<a
  href="/contact"
  className="group mt-8 inline-flex items-center gap-6 rounded-full bg-[#84CC16] py-2 pl-7 pr-2 text-lg font-medium text-white transition-all duration-300"
>
  <span>Start a project</span>

  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#111114] transition-transform duration-500 ease-out group-hover:rotate-45">
    <ArrowUpRight size={24} strokeWidth={2} />
  </span>
</a>
        </div>
      </section>
      <Footer />
    </main>
  );
}

function Differentiator({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="flex gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-lime-400/10 text-lime-400">
        {icon}
      </div>
      <div>
        <p className="font-medium text-slate-200">{title}</p>
        <p className="text-sm text-slate-400">{body}</p>
      </div>
    </div>
  );
}

function Principle({ title, body }: { title: string; body: string }) {
  return (
    <div className="border-l border-lime-400/20 pl-4">
      <p className="mb-2 font-medium text-slate-200">{title}</p>
      <p className="text-sm leading-relaxed text-slate-400">{body}</p>
    </div>
  );
}
