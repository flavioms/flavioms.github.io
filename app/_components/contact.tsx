"use client";

import React from "react";
import { Mail, Phone, MessageCircle } from "lucide-react";
import { useLanguage } from "../_hooks/use-language";
import { useScrollReveal } from "../_hooks/use-scroll-reveal";
import Magnetic from "./magnetic";

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const ref = useScrollReveal<HTMLElement>({ targets: ".contact-reveal" });

  return (
    <section id="contact" ref={ref} className="scroll-mt-24 relative overflow-hidden bg-gray-900 px-6 py-24 text-center">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/20 blur-[140px]" />

      <h2 className="contact-reveal mb-6 text-3xl font-semibold">{t.contact.heading}</h2>

      <p className="contact-reveal mx-auto mb-8 max-w-2xl text-gray-400">{t.contact.intro}</p>

      <div className="contact-reveal flex flex-col items-center gap-4">
        <Magnetic>
          <a
            href="mailto:flaviomartins_silva@hotmail.com"
            data-cursor-hover
            aria-label={t.contact.email}
            className="animated-border flex items-center gap-3 rounded-lg bg-gray-800 px-4 py-2 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-gray-700"
          >
            <Mail className="h-5 w-5 text-brand-2" />
            flaviomartins_silva@hotmail.com
          </a>
        </Magnetic>

        <Magnetic>
          <a
            href="tel:+5524992380390"
            data-cursor-hover
            aria-label={t.contact.phone}
            className="animated-border flex items-center gap-3 rounded-lg bg-gray-800 px-4 py-2 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-gray-700"
          >
            <Phone className="h-5 w-5 text-brand-2" />
            +55 24 99238-0390
          </a>
        </Magnetic>

        <Magnetic>
          <a
            href="https://wa.me/5524992380390"
            target="_blank"
            rel="noreferrer"
            data-cursor-hover
            className="animated-border flex items-center gap-3 rounded-lg bg-gray-800 px-4 py-2 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-gray-700"
          >
            <MessageCircle className="h-5 w-5 text-brand-2" />
            {t.contact.whatsapp}
          </a>
        </Magnetic>
      </div>
    </section>
  );
};

export default Contact;
