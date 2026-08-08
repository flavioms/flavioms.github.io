"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, EASE, prefersReducedMotion } from "../_lib/gsap";

interface ScrollRevealOptions {
  /** CSS selector (relative to the container) for items to stagger; defaults to the container itself. */
  targets?: string;
  y?: number;
  stagger?: number;
  duration?: number;
  start?: string;
}

/**
 * Fades + slides elements up into place as they scroll into view, with an
 * optional stagger across matched children. Shared by every section that
 * needs a scroll-triggered entrance so the GSAP boilerplate lives in one
 * place. No-ops entirely under `prefers-reduced-motion`.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: ScrollRevealOptions = {},
) {
  const ref = useRef<T | null>(null);
  const { targets, y = 40, stagger = 0.08, duration = 0.8, start = "top 82%" } = options;

  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return;

      const els = targets ? ref.current.querySelectorAll(targets) : ref.current;

      gsap.set(els, { opacity: 0, y });
      gsap.to(els, {
        opacity: 1,
        y: 0,
        duration,
        stagger,
        ease: EASE.smooth,
        scrollTrigger: {
          trigger: ref.current,
          start,
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: ref },
  );

  return ref;
}
