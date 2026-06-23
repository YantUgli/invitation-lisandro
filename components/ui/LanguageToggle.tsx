"use client";

import React from "react";
import { useLang } from "@/lib/LanguageContext";

export function LanguageToggle() {
  const { lang, toggle } = useLang();
  return (
    <button
      onClick={toggle}
      className="fixed top-4 right-5 z-50 flex items-center gap-1 rounded-full bg-sage-deep/80 backdrop-blur-sm px-3 py-1.5 text-xs font-semibold text-cream tracking-widest shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-muted"
      aria-label="Toggle language"
    >
      <span className={lang === "id" ? "opacity-100" : "opacity-40"}>ID</span>
      <span className="opacity-40 text-sage-soft">/</span>
      <span className={lang === "en" ? "opacity-100" : "opacity-40"}>EN</span>
    </button>
  );
}
