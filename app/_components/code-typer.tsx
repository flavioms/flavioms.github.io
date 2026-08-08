"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion } from "../_lib/gsap";

const SNIPPET = `const engineer = {
  name: "Flavio Martins",
  role: "Senior Frontend Engineer",
  stack: ["React", "Next.js", "TypeScript", "GraphQL", "AWS"],
  focus: "performance, a11y, SEO",
};`;

/**
 * Decorative "terminal" typing loop sitting behind the Hero headline —
 * types the snippet out, holds, deletes it, and repeats. Driven by a GSAP
 * tween over a proxy index (not `setInterval`) so it shares the project's
 * easing/reduced-motion conventions. Purely decorative: `aria-hidden`,
 * `select-none`, never intercepts pointer events.
 */
export default function CodeTyper() {
  const [displayed, setDisplayed] = useState(prefersReducedMotion() ? SNIPPET : "");
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const proxy = { i: 0 };
      const tl = gsap.timeline({ repeat: -1 });

      tl.to(proxy, {
        i: SNIPPET.length,
        duration: SNIPPET.length * 0.035,
        ease: "none",
        onUpdate: () => setDisplayed(SNIPPET.slice(0, Math.floor(proxy.i))),
      })
        .to({}, { duration: 2 })
        .to(proxy, {
          i: 0,
          duration: SNIPPET.length * 0.015,
          ease: "none",
          onUpdate: () => setDisplayed(SNIPPET.slice(0, Math.floor(proxy.i))),
        })
        .to({}, { duration: 0.6 });
    },
    { scope: scopeRef },
  );

  return (
    <div
      ref={scopeRef}
      aria-hidden="true"
      className="pointer-events-none absolute right-6 top-28 hidden w-[26rem] -rotate-2 select-none rounded-xl border border-white/10 bg-white/[0.02] p-5 opacity-[0.16] md:block lg:right-16"
    >
      <div className="mb-4 flex gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
      </div>
      <pre className="whitespace-pre-wrap break-words font-mono text-sm leading-relaxed text-white">
        {displayed}
        <span className="animate-[blink_1s_step-end_infinite]">▍</span>
      </pre>
    </div>
  );
}
