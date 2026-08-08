"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/** Shared easing tokens, kept in sync with the CSS `--ease-smooth` custom property. */
export const EASE = {
  smooth: "power3.out",
  snappy: "power2.out",
  soft: "sine.inOut",
} as const;

/** True when the visitor asked the OS for reduced motion. Safe to call on the client only. */
export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True when the primary input is a fine pointer (mouse/trackpad), not touch. */
export const hasFinePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;

export { gsap, ScrollTrigger };
