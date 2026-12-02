"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { projects, type Project } from "@/lib/data";
import { ProjectMockup } from "./project-mockup";
import { Marquee } from "./marquee";

export function Work() {
  return (
    <section id="work" className="relative w-full border-b-2 border-ink bg-bone">
      <div className="border-b-2 border-ink bg-ink py-2 text-zap">
        <Marquee
          items={["WORK", "CASE STUDIES", "SHIPPED", "07 PROJECTS", "AI · BACKEND · GRAPHICS"]}
          size="sm"
        />
      </div>

      <div className="mx-auto max-w-[1600px] px-4 py-16 md:px-8 md:py-24">
        <div className="mb-10 flex flex-col gap-4 border-b-2 border-ink pb-4 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="font-mono text-xs uppercase opacity-60">§ 02 — Selected Work</div>
            <h2 className="mt-2 font-display uppercase text-7xl md:text-9xl lg:text-10xl">
              SELECTED <span className="text-coral">WORK.</span>
            </h2>
          </div>
          <div className="max-w-md font-mono text-xs uppercase leading-relaxed opacity-70 md:text-sm">
            Anonymized where required. Some shots replaced with abstract mockups out of respect for client NDAs. Drop me a line for the full case studies.
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reduce = useReducedMotion();
  const [hover, setHover] = useState(false);

  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.1 }}
      viewport={{ once: true, amount: 0.2 }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="group relative cursor-pointer brut-border bg-bone p-4 transition-shadow hover:brut-shadow md:p-6"
      style={{
        boxShadow: hover && !reduce ? "10px 10px 0 0 var(--ink)" : "4px 4px 0 0 var(--ink)",
        transform: hover && !reduce ? "translate(-2px,-2px)" : "translate(0,0)",
        transition: "box-shadow 200ms ease, transform 200ms ease",
      }}
    >
      <div className="flex items-start justify-between gap-3 border-b-2 border-ink pb-3">
        <span className="font-display text-5xl leading-none md:text-6xl">{project.number}</span>
        <span className="text-right font-mono text-[10px] uppercase opacity-70 md:text-xs">
          {project.year}
          <br />
          {project.client}
        </span>
      </div>

      <ProjectMockupWrap>
        <ProjectMockup project={project} />
      </ProjectMockupWrap>

      <div className="mt-5 flex items-baseline justify-between gap-2">
        <h3 className="font-display text-3xl uppercase leading-tight md:text-4xl">
          <Link href={`/work/${project.id}/`} className="hover:text-coral">
            {project.title}
          </Link>
        </h3>
        <span className="font-mono text-[10px] uppercase opacity-60 md:text-xs">↗</span>
      </div>

      <p className="mt-2 font-mono text-xs uppercase opacity-70 md:text-sm">{project.type}</p>

      <p className="mt-4 text-base leading-relaxed">{project.blurb}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <span
            key={s}
            className="brut-border bg-bone px-2 py-1 font-mono text-[10px] uppercase tracking-tight"
          >
            {s}
          </span>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Link
          href={`/work/${project.id}/`}
          aria-label={`Read the case study: ${project.title}`}
          className="inline-flex cursor-pointer items-center brut-border bg-ink px-3 py-2 font-mono text-[11px] uppercase tracking-tight text-zap transition hover:bg-coral hover:text-ink"
        >
          Case study →
        </Link>
        {project.link && (
          <a
          href={project.link.url}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex cursor-pointer items-center brut-border bg-zap px-3 py-2 font-mono text-[11px] uppercase tracking-tight text-ink transition hover:bg-ink hover:text-zap"
        >
          {project.link.label} ↗
        </a>
        )}
      </div>

      {/* Expanded body on hover */}
      <motion.div
        animate={{ height: hover ? "auto" : 0, opacity: hover ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="overflow-hidden"
      >
        <p className="mt-4 border-t-2 border-dashed border-ink pt-4 text-sm leading-relaxed opacity-90">
          {project.body}
        </p>
      </motion.div>
    </motion.li>
  );
}

function ProjectMockupWrap({ children }: { children: React.ReactNode }) {
  return <div className="mt-5">{children}</div>;
}
