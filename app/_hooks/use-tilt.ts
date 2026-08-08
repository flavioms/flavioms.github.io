"use client";

import { useRef, MouseEvent } from "react";
import { gsap, hasFinePointer, prefersReducedMotion } from "../_lib/gsap";

/**
 * 3D tilt-on-hover for cards: rotates the element toward the cursor within
 * its bounds and eases back to flat on leave. Shared by Skills and Projects
 * cards — each card renders its own component instance so this hook stays a
 * top-level call (not inside a `.map()` callback).
 */
export function useTilt<T extends HTMLElement = HTMLDivElement>(max = 10) {
  const ref = useRef<T | null>(null);

  const onMouseMove = (event: MouseEvent<T>) => {
    if (!ref.current || !hasFinePointer() || prefersReducedMotion()) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    gsap.to(ref.current, {
      rotateX: -py * max,
      rotateY: px * max,
      transformPerspective: 600,
      duration: 0.4,
      ease: "power3.out",
    });
  };

  const onMouseLeave = () => {
    if (!ref.current) return;
    gsap.to(ref.current, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "power3.out" });
  };

  return { ref, onMouseMove, onMouseLeave };
}
