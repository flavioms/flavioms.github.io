"use client";

import React, { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { Languages, Menu, X } from "lucide-react";
import { gsap } from "../_lib/gsap";
import { useLanguage } from "../_hooks/use-language";

export default function Nav() {
  const { t, toggleLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = t.nav.links
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [t.nav.links]);

  useGSAP(
    () => {
      if (!mobileOpen || !menuRef.current) return;
      gsap.from(".mobile-nav-link", {
        opacity: 0,
        y: 16,
        duration: 0.4,
        stagger: 0.06,
        ease: "power3.out",
      });
    },
    { dependencies: [mobileOpen], scope: menuRef },
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[80] transition-[background-color,backdrop-filter,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled ? "border-b border-white/10 bg-gray-950/70 backdrop-blur-lg" : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          data-cursor-hover
          className="group text-xl font-bold tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-[6deg]"
        >
          <span className="text-gradient">FM</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {t.nav.links.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                data-cursor-hover
                className={`relative text-sm font-medium transition-colors duration-300 ${
                  activeId === link.id ? "text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px w-full origin-left bg-gradient-to-r from-brand to-brand-2 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    activeId === link.id ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleLanguage}
            data-cursor-hover
            aria-label={t.meta.switchTo}
            className="flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-gray-300 transition-colors duration-300 hover:border-brand-2 hover:text-white"
          >
            <Languages className="h-3.5 w-3.5" />
            {t.meta.languageLabel}
          </button>

          <a
            href="#contact"
            data-cursor-hover
            className="hidden rounded-full bg-white px-4 py-1.5 text-sm font-medium text-black transition-opacity duration-300 hover:opacity-80 sm:inline-block"
          >
            {t.nav.cta}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={mobileOpen}
            data-cursor-hover
            className="md:hidden"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          ref={menuRef}
          className="border-t border-white/10 bg-gray-950/95 px-6 py-6 backdrop-blur-lg md:hidden"
        >
          <ul className="flex flex-col gap-4">
            {t.nav.links.map((link) => (
              <li key={link.id} className="mobile-nav-link">
                <a
                  href={`#${link.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-medium text-gray-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
