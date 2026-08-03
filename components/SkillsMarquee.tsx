"use client";

import { motion, useReducedMotion } from "framer-motion";

const SKILLS = [
  "C/C++", "JavaScript", "Python", "TypeScript", "React/Next.js",
  "Node.js", "Express.js", "Socket.io", "SQL", "PostgreSQL", "MongoDB",
  "GraphQL", "Docker", "BBN", "HTML", "CSS", "Tailwind CSS", "Hono",
  "Git", "Prisma",
];

export default function SkillsMarquee() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="border-y border-white/10 bg-[#0D1117] py-8">
      <p className="mb-6 text-center font-mono text-xs uppercase tracking-widest text-slate-500">
        Built With
      </p>

      <div
        className="relative overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%)",
        }}
      >
        <motion.div
          className="flex w-max items-center gap-10"
          animate={reduceMotion ? {} : { x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          {[...SKILLS, ...SKILLS].map((skill, i) => (
            <span
              key={`${skill}-${i}`}
              className="shrink-0 text-sm text-slate-500 transition hover:text-lime-400"
            >
              {skill}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
