"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ChevronDown } from "lucide-react";
import { gsap, EASE, prefersReducedMotion } from "../_lib/gsap";
import { useLanguage } from "../_hooks/use-language";
import Magnetic from "./magnetic";
import CodeTyper from "./code-typer";

const Hero: React.FC = () => {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !ref.current) return;

      const tl = gsap.timeline({ defaults: { ease: EASE.smooth } });
      tl.from(".hero-eyebrow", { opacity: 0, y: 20, duration: 0.6 })
        .from(".hero-word", { opacity: 0, y: 40, stagger: 0.06, duration: 0.8 }, "-=0.3")
        .from(".hero-tagline", { opacity: 0, y: 20, duration: 0.7 }, "-=0.4")
        .from(".hero-subtext", { opacity: 0, y: 20, duration: 0.7 }, "-=0.5")
        .from(".hero-cta", { opacity: 0, y: 20, duration: 0.6, stagger: 0.1 }, "-=0.5")
        .from(".hero-scroll-hint", { opacity: 0, duration: 0.6 }, "-=0.2");
    },
    { scope: ref },
  );

  const nameWords = t.hero.name.split(" ");

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="animate-aurora-1 absolute left-1/4 top-1/4 h-[36rem] w-[36rem] rounded-full bg-brand/40 blur-[110px]" />
        <div className="animate-aurora-2 absolute bottom-1/4 right-1/4 h-[32rem] w-[32rem] rounded-full bg-brand-2/35 blur-[110px]" />
      </div>

      <CodeTyper />

      <p className="hero-eyebrow mb-4 text-sm font-medium uppercase tracking-[0.3em] text-brand-2">
        {t.hero.eyebrow}
      </p>

      <h1 className="mb-6 flex flex-wrap justify-center gap-x-4 text-4xl font-bold leading-tight md:text-7xl">
        {nameWords.map((word, index) => (
          <span key={index} className="hero-word text-gradient inline-block">
            {word}
          </span>
        ))}
      </h1>

      <p className="hero-tagline max-w-3xl text-lg leading-relaxed text-gray-300 md:text-xl">
        {t.hero.tagline}
      </p>

      <p className="hero-subtext text-md mt-4 max-w-2xl text-gray-400">{t.hero.subtext}</p>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Magnetic className="hero-cta">
          <a
            href="https://www.linkedin.com/in/flavio-martins/"
            target="_blank"
            rel="noreferrer"
            data-cursor-hover
            className="animated-border block rounded-lg bg-white px-6 py-3 font-medium text-black transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-80"
          >
            {t.hero.ctaLinkedin}
          </a>
        </Magnetic>

        <Magnetic className="hero-cta">
          <a
            href="https://github.com/flavioms"
            target="_blank"
            rel="noreferrer"
            data-cursor-hover
            className="animated-border block rounded-lg border border-gray-500 px-6 py-3 font-medium transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-gray-800"
          >
            {t.hero.ctaGithub}
          </a>
        </Magnetic>
      </div>

      <div className="hero-scroll-hint animate-scroll-hint absolute bottom-10 flex flex-col items-center gap-2 text-xs uppercase tracking-widest text-gray-500">
        <span>{t.hero.scrollHint}</span>
        <ChevronDown className="h-4 w-4" />
      </div>
    </section>
  );
};

export default Hero;
