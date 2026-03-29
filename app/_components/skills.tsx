import React from 'react';
import { Code2, Atom, Layers, Wind, Cloud, TestTube2, Gauge, Boxes } from "lucide-react";

const skills = [
  { name: "React", icon: Atom },
  { name: "Next.js", icon: Layers },
  { name: "TypeScript", icon: Code2 },
  { name: "Tailwind", icon: Wind },
  { name: "AWS", icon: Cloud },
  { name: "Testing", icon: TestTube2 },
  { name: "Performance", icon: Gauge },
  { name: "Architecture", icon: Boxes },
];

const Skills: React.FC = () => {
  return <section className="py-20 px-6 bg-gray-900">
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-semibold mb-8">Skills & Technologies</h2>

      <p className="text-gray-400 mb-6">
        Strong expertise in modern frontend stack, performance
        optimization, scalable architecture, and testing.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {skills.map((skill) => {
          const Icon = skill.icon;
          return (
            <div
              key={skill.name}
              className="bg-gray-800 p-6 rounded-xl flex flex-col items-center gap-3 hover:scale-105 transition"
            >
              <Icon className="w-8 h-8 text-white" />
              <span className="text-sm">{skill.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  </section>
}

export default Skills;