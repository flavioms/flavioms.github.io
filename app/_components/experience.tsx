"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { Atom, Layers, Code2, Share2, Cloud, Server, Boxes, TestTube2, Database, LucideIcon } from "lucide-react";
import { gsap, prefersReducedMotion } from "../_lib/gsap";
import { useLanguage } from "../_hooks/use-language";
import { useScrollReveal } from "../_hooks/use-scroll-reveal";

const TAG_ICON: Record<string, LucideIcon> = {
  React: Atom,
  "Next.js": Layers,
  TypeScript: Code2,
  GraphQL: Share2,
  AWS: Cloud,
  Terraform: Boxes,
  Kafka: Share2,
  Redis: Database,
  Strapi: Layers,
  Docker: Boxes,
  Cypress: TestTube2,
  Jest: TestTube2,
  Redux: Boxes,
  MobX: Boxes,
  NestJS: Server,
  "Node.js": Server,
  Express: Server,
  PostgreSQL: Database,
  REST: Share2,
  ERP: Boxes,
  ADVPL: Code2,
  "Systems Analysis": Boxes,
  "Análise de Sistemas": Boxes,
};

function initials(company: string) {
  return company
    .split(/\s+/)
    .filter((word) => /[A-Za-zÀ-ÿ]/.test(word[0]))
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}

const Experience: React.FC = () => {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);
  const sectionRef = useScrollReveal<HTMLElement>({ targets: ".experience-card" });

  useGSAP(
    () => {
      if (prefersReducedMotion() || !containerRef.current || !lineFillRef.current) return;

      gsap.set(lineFillRef.current, { scaleY: 0, transformOrigin: "top center" });
      gsap.to(lineFillRef.current, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          end: "bottom 70%",
          scrub: true,
        },
      });
    },
    { scope: containerRef },
  );

  return (
    <section id="experience" ref={sectionRef} className="scroll-mt-24 mx-auto max-w-5xl px-6 py-24">
      <h2 className="mb-3 text-3xl font-semibold">{t.experience.heading}</h2>
      <p className="mb-12 max-w-2xl text-gray-400">{t.experience.intro}</p>

      <div ref={containerRef} className="relative pl-12 md:pl-16">
        <div className="absolute left-4 top-0 h-full w-px bg-white/10 md:left-6" aria-hidden="true" />
        <div
          ref={lineFillRef}
          className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-brand to-brand-2 md:left-6"
          aria-hidden="true"
        />

        <div className="space-y-14">
          {t.experience.roles.map((role) => (
            <div key={role.company} className="experience-card relative">
              <div className="absolute -left-[2.15rem] top-0 flex h-8 w-8 items-center justify-center rounded-full bg-gray-950 text-xs font-bold ring-2 ring-brand md:-left-[2.65rem]">
                <span className="text-gradient">{initials(role.company)}</span>
              </div>

              <div className="animated-border rounded-xl bg-gray-900/60 p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-bold text-white">
                    {role.role} — {role.company}
                  </h3>
                  <span className="text-sm text-gray-500">{role.period}</span>
                </div>
                <p className="mt-1 text-sm text-gray-500">{role.location}</p>

                <p className="mt-3 leading-relaxed text-gray-400">{role.description}</p>

                <ul className="mt-3 list-inside list-disc text-gray-400">
                  {role.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-2">
                  {role.tags.map((tag) => {
                    const Icon = TAG_ICON[tag] ?? Code2;
                    return (
                      <span
                        key={tag}
                        className="flex items-center gap-1.5 rounded-full bg-gray-800 px-3 py-1 text-xs text-gray-300"
                      >
                        <Icon className="h-3 w-3 text-brand-2" />
                        {tag}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
