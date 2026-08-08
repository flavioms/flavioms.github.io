"use client";

import React from "react";
import { LanguageProvider } from "../_context/language-context";
import Nav from "./nav";
import ScrollProgress from "./scroll-progress";
import Cursor from "./cursor";
import Preloader from "./preloader";

/**
 * Client-side shell mounted once in the root layout: language state plus the
 * chrome that lives above every page (nav, scroll progress, custom cursor,
 * intro preloader). Kept separate from `layout.tsx` so the layout itself can
 * stay a Server Component and export `metadata`.
 */
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <Preloader />
      <ScrollProgress />
      <Cursor />
      <Nav />
      {children}
    </LanguageProvider>
  );
}
