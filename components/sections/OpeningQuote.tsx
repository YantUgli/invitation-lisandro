"use client";

import React from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { FloralDivider } from "@/components/ui/FloralDivider";
import { useLang } from "@/lib/LanguageContext";
import { openingQuote } from "@/content/invitation";

export function OpeningQuote() {
  const { lang } = useLang();
  return (
    <SectionWrapper className="bg-ivory text-center max-w-[480px] mx-auto">
      <FloralDivider className="mb-8" />
      <blockquote className="space-y-4">
        <p
          className="text-text-body italic leading-relaxed text-base"
          style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.15rem" }}
        >
          &ldquo;{openingQuote[lang]}&rdquo;
        </p>
        <footer className="text-text-muted text-sm tracking-wider uppercase">
          {openingQuote.source}
        </footer>
      </blockquote>
      <FloralDivider className="mt-8" />
    </SectionWrapper>
  );
}
