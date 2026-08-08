"use client";

import { useContext } from "react";
import { LanguageContext } from "../_context/language-context";
import { translations } from "../_lib/translations";

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return {
    language: ctx.language,
    setLanguage: ctx.setLanguage,
    toggleLanguage: ctx.toggleLanguage,
    t: translations[ctx.language],
  };
}
