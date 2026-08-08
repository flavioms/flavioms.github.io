"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../_lib/gsap";

/** Thin gradient bar pinned to the top of the viewport, tracking scroll progress. */
export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!barRef.current || prefersReducedMotion()) return;

    gsap.set(barRef.current, { scaleX: 0, transformOrigin: "left center" });

    const trigger = ScrollTrigger.create({
      start: 0,
      end: () => document.documentElement.scrollHeight - window.innerHeight,
      onUpdate: (self) => {
        gsap.set(barRef.current, { scaleX: self.progress });
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-[90] h-[3px] bg-transparent">
      <div ref={barRef} className="h-full w-full bg-gradient-to-r from-brand to-brand-2" />
    </div>
  );
}
