"use client";

import React, { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { Mail, MessageCircle, ArrowUp, Languages } from "lucide-react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../_lib/gsap";
import { useLanguage } from "../_hooks/use-language";
import { GitHubIcon, LinkedInIcon } from "./brand-icons";

const RADIUS = 18;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const socialLinks = [
  { href: "https://www.linkedin.com/in/flavio-martins/", label: "LinkedIn", Icon: LinkedInIcon, external: true },
  { href: "https://github.com/flavioms", label: "GitHub", Icon: GitHubIcon, external: true },
  { href: "mailto:flaviomartins_silva@hotmail.com", label: "Email", Icon: Mail, external: false },
  { href: "https://wa.me/5524992380390", label: "WhatsApp", Icon: MessageCircle, external: true },
];

const Footer: React.FC = () => {
  const { t, toggleLanguage } = useLanguage();
  const ringRef = useRef<SVGCircleElement>(null);
  const [visible, setVisible] = useState(false);

  useGSAP(() => {
    if (prefersReducedMotion() || !ringRef.current) return;

    gsap.set(ringRef.current, { strokeDasharray: CIRCUMFERENCE, strokeDashoffset: CIRCUMFERENCE });

    const trigger = ScrollTrigger.create({
      start: 0,
      end: () => document.documentElement.scrollHeight - window.innerHeight,
      onUpdate: (self) => {
        gsap.set(ringRef.current, { strokeDashoffset: CIRCUMFERENCE * (1 - self.progress) });
        setVisible(self.progress > 0.05);
      },
    });

    return () => trigger.kill();
  }, []);

  const scrollToTop = () => {
    document.getElementById("top")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/10 px-6 py-10 text-center text-sm text-gray-500">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6">
        <div className="flex items-center gap-4">
          {socialLinks.map(({ href, label, Icon, external }) => (
            <a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
              data-cursor-hover
              aria-label={label}
              className="rounded-full border border-white/10 p-2.5 text-gray-400 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-brand-2 hover:text-white"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={toggleLanguage}
          data-cursor-hover
          className="flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400 transition-colors duration-300 hover:text-white"
        >
          <Languages className="h-3 w-3" />
          {t.meta.languageLabel}
        </button>

        <p>
          © {new Date().getFullYear()} Flavio Martins – {t.footer.rights}
        </p>
      </div>

      <button
        type="button"
        onClick={scrollToTop}
        data-cursor-hover
        aria-label={t.footer.backToTop}
        className={`fixed bottom-6 right-6 z-[70] flex h-12 w-12 items-center justify-center rounded-full bg-gray-900/80 backdrop-blur transition-opacity duration-300 ${
          visible ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <svg className="absolute h-12 w-12 -rotate-90" viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r={RADIUS} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={2} />
          <circle
            ref={ringRef}
            cx="20"
            cy="20"
            r={RADIUS}
            fill="none"
            stroke="url(#footer-ring-gradient)"
            strokeWidth={2}
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="footer-ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: "var(--brand)" }} />
              <stop offset="100%" style={{ stopColor: "var(--brand-2)" }} />
            </linearGradient>
          </defs>
        </svg>
        <ArrowUp className="h-4 w-4 text-white" />
      </button>
    </footer>
  );
};

export default Footer;
