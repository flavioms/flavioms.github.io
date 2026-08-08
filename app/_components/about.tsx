"use client";

import React from "react";
import { useLanguage } from "../_hooks/use-language";
import { useScrollReveal } from "../_hooks/use-scroll-reveal";

const About: React.FC = () => {
  const { t } = useLanguage();
  const ref = useScrollReveal<HTMLElement>({ targets: ".about-reveal" });

  return (
    <section id="about" ref={ref} className="scroll-mt-24 mx-auto max-w-5xl px-6 py-24">
      <h2 className="about-reveal mb-6 text-3xl font-semibold">{t.about.heading}</h2>

      <div className="space-y-4 leading-relaxed text-gray-400">
        {t.about.paragraphs.map((paragraph, index) => (
          <p key={index} className="about-reveal">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
};

export default About;
