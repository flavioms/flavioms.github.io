"use client";

import React, { createContext, useEffect, useSyncExternalStore } from "react";
import { Language } from "../_lib/translations";

const STORAGE_KEY = "flavioms:language";

// Module-level store so the language toggle works outside of React's normal
// setState-in-effect flow: `useSyncExternalStore` reads/subscribes to it,
// which is the idiomatic way to bridge a browser API (localStorage) into
// React state without the hydration flash a `useState` + `useEffect` pair
// would cause here.
let cachedLanguage: Language | null = null;
const listeners = new Set<() => void>();

function readStoredLanguage(): Language {
  if (cachedLanguage) return cachedLanguage;
  const stored = window.localStorage.getItem(STORAGE_KEY);
  cachedLanguage = stored === "en" || stored === "pt" ? stored : "en";
  return cachedLanguage;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): Language {
  return readStoredLanguage();
}

function getServerSnapshot(): Language {
  return "en";
}

function persistLanguage(next: Language) {
  cachedLanguage = next;
  window.localStorage.setItem(STORAGE_KEY, next);
  listeners.forEach((listener) => listener());
}

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
  }, [language]);

  const setLanguage = (next: Language) => persistLanguage(next);
  const toggleLanguage = () => persistLanguage(language === "en" ? "pt" : "en");

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}
