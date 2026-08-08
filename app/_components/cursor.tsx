"use client";

import { useEffect, useRef } from "react";
import { gsap, hasFinePointer, prefersReducedMotion } from "../_lib/gsap";

/**
 * Custom trailing cursor (dot + lagging ring) that scales up over
 * interactive elements. Only activates for fine pointers without a
 * reduced-motion preference — the default OS cursor is otherwise left
 * untouched, so touch/keyboard users never lose their cursor.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add("custom-cursor-active");

    const moveDotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" });
    const moveDotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });
    const moveRingX = gsap.quickTo(ring, "x", { duration: 0.4, ease: "power3.out" });
    const moveRingY = gsap.quickTo(ring, "y", { duration: 0.4, ease: "power3.out" });

    const onMove = (event: MouseEvent) => {
      moveDotX(event.clientX);
      moveDotY(event.clientY);
      moveRingX(event.clientX);
      moveRingY(event.clientY);
    };

    const onOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const hoverable = target.closest("a, button, [data-cursor-hover]");
      gsap.to(ring, { scale: hoverable ? 1.8 : 1, duration: 0.3, ease: "power3.out" });
      gsap.to(dot, { scale: hoverable ? 0 : 1, duration: 0.3, ease: "power3.out" });
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[100] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[100] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/50"
        aria-hidden="true"
      />
    </>
  );
}
