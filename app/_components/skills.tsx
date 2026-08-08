"use client";

import React from "react";
import {
  Atom,
  Layers,
  Code2,
  Server,
  Share2,
  Cloud,
  Wind,
  TestTube2,
  Gauge,
  Accessibility,
  Boxes,
  BarChart3,
  LucideIcon,
} from "lucide-react";
import { useLanguage } from "../_hooks/use-language";
import { useScrollReveal } from "../_hooks/use-scroll-reveal";
import { useTilt } from "../_hooks/use-tilt";

const icons: LucideIcon[] = [
  Atom,
  Layers,
  Code2,
  Server,
  Share2,
  Cloud,
  Wind,
  TestTube2,
  Gauge,
  Accessibility,
  Boxes,
  BarChart3,
];

const skillNames = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "GraphQL",
  "AWS",
  "Tailwind",
  "Testing",
  "Performance",
  "Accessibility",
  "Architecture",
  "Analytics",
];

function SkillCard({ name, Icon, index }: { name: string; Icon: LucideIcon; index: number }) {
  const { ref, onMouseMove, onMouseLeave } = useTilt<HTMLDivElement>(8);

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      data-cursor-hover
      style={{ transformStyle: "preserve-3d" }}
      className="skill-card animated-border flex flex-col items-center gap-3 rounded-xl bg-gray-800 p-6 will-change-transform"
    >
      <Icon className="animate-float h-8 w-8 text-white" style={{ animationDelay: `${index * 0.15}s` }} />
      <span className="text-sm">{name}</span>
    </div>
  );
}

const Skills: React.FC = () => {
  const { t } = useLanguage();
  const ref = useScrollReveal<HTMLElement>({ targets: ".skill-card" });

  return (
    <section id="skills" ref={ref} className="scroll-mt-24 bg-gray-900 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-8 text-3xl font-semibold">{t.skills.heading}</h2>

        <p className="mb-6 text-gray-400">{t.skills.intro}</p>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {skillNames.map((name, index) => (
            <SkillCard key={name} name={name} Icon={icons[index]} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
