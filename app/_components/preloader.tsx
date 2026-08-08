"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion } from "../_lib/gsap";

const STORAGE_KEY = "flavioms:preloaded";
const NAME = "Flavio Martins";
const NBSP = " ";

// Memoized so the sessionStorage read (and the "seen it" write) only ever
// happens once per page load, no matter how many times React calls the
// snapshot getter — keeps this a pure-enough read for `useSyncExternalStore`
// instead of a `useEffect` + `setState` pair (which flashes the preloader
// content for a frame before the effect can hide it).
let cachedShouldShow: boolean | null = null;

function computeShouldShow(): boolean {
  if (cachedShouldShow !== null) return cachedShouldShow;
  const alreadySeen = window.sessionStorage.getItem(STORAGE_KEY) === "1";
  cachedShouldShow = !alreadySeen && !prefersReducedMotion();
  if (cachedShouldShow) window.sessionStorage.setItem(STORAGE_KEY, "1");
  return cachedShouldShow;
}

function subscribe() {
  return () => {};
}

function getServerSnapshot() {
  return false;
}

/**
 * Brief name-assembling intro animation, shown once per browser session and
 * skipped entirely under `prefers-reduced-motion` (checked before the
 * timeline is even built, so there is never a flash of preloader content).
 */
export default function Preloader() {
  const shouldShow = useSyncExternalStore(subscribe, computeShouldShow, getServerSnapshot);
  const [dismissed, setDismissed] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!shouldShow || dismissed || !ref.current) return;

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => setDismissed(true),
      });

      tl.from(".preloader-letter", { yPercent: 120, opacity: 0, duration: 0.6, stagger: 0.035 })
        .to(".preloader-letter", { yPercent: -120, opacity: 0, duration: 0.5, stagger: 0.025, delay: 0.3 })
        .to(ref.current, { yPercent: -100, duration: 0.6 }, "-=0.2");
    },
    { dependencies: [shouldShow], scope: ref },
  );

  if (!shouldShow || dismissed) return null;

  return (
    <div
      ref={ref}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-gray-950"
      role="presentation"
    >
      <div className="flex overflow-hidden text-3xl font-bold tracking-tight md:text-5xl">
        {NAME.split("").map((char, index) => (
          <span key={index} className="preloader-letter text-gradient inline-block">
            {char === " " ? NBSP : char}
          </span>
        ))}
      </div>
    </div>
  );
}
