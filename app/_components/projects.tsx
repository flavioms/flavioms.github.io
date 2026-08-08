"use client";

import React from "react";
import { TrendingUp, Palette, Gauge, Boxes, ArrowUpRight, LucideIcon } from "lucide-react";
import { useLanguage } from "../_hooks/use-language";
import { useScrollReveal } from "../_hooks/use-scroll-reveal";
import { useTilt } from "../_hooks/use-tilt";
import { ProjectEntry } from "../_lib/translations";

const icons: LucideIcon[] = [TrendingUp, Palette, Gauge, Boxes];

function ProjectCard({ project, Icon }: { project: ProjectEntry; Icon: LucideIcon }) {
  const { ref, onMouseMove, onMouseLeave } = useTilt<HTMLDivElement>(6);

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      data-cursor-hover
      style={{ transformStyle: "preserve-3d" }}
      className="project-card animated-border group relative overflow-hidden rounded-xl bg-gray-800 p-6 will-change-transform"
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-brand/20 opacity-0 blur-2xl transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100" />

      <div className="mb-4 flex items-center justify-between">
        <Icon className="h-7 w-7 text-brand-2" />
        <ArrowUpRight className="h-5 w-5 -translate-x-1 translate-y-1 text-gray-500 opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-white group-hover:opacity-100" />
      </div>

      <h3 className="mb-2 text-xl font-bold">{project.title}</h3>
      <p className="mb-4 text-sm text-gray-400">{project.description}</p>

      <ul className="space-y-1 text-sm text-gray-400">
        {project.bullets.map((bullet) => (
          <li key={bullet}>• {bullet}</li>
        ))}
      </ul>
    </div>
  );
}

const Projects: React.FC = () => {
  const { t } = useLanguage();
  const ref = useScrollReveal<HTMLElement>({ targets: ".project-card" });

  return (
    <section id="projects" ref={ref} className="scroll-mt-24 bg-gray-900 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-8 text-3xl font-semibold">{t.projects.heading}</h2>

        <p className="mb-10 max-w-3xl text-gray-400">{t.projects.intro}</p>

        <div className="grid gap-8 md:grid-cols-2">
          {t.projects.items.map((project, index) => (
            <ProjectCard key={project.title} project={project} Icon={icons[index] ?? Boxes} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
