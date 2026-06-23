"use client";

import React from "react";
import { motion } from "framer-motion";
import { FloralCorner } from "@/components/ui/FloralCorner";
import { FloralDivider } from "@/components/ui/FloralDivider";
import { useLang } from "@/lib/LanguageContext";
import { couple, footer } from "@/content/invitation";

export function FooterSection() {
  const { lang } = useLang();
  return (
    <motion.footer
      className="relative bg-sage-deep text-cream text-center px-6 py-16 overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* floral corners */}
      <FloralCorner position="top-left" size={80} className="absolute top-0 left-0 opacity-30" />
      <FloralCorner position="top-right" size={80} className="absolute top-0 right-0 opacity-30" />
      <FloralCorner position="bottom-left" size={80} className="absolute bottom-0 left-0 opacity-30" />
      <FloralCorner position="bottom-right" size={80} className="absolute bottom-0 right-0 opacity-30" />

      <div className="relative z-10 max-w-[400px] mx-auto">
        <FloralDivider className="mb-8 [&>div]:bg-cream/30 [&>svg_path]:fill-cream/40 [&>svg_circle]:fill-cream/40" />

        <p className="text-cream/80 text-sm leading-relaxed mb-6 italic">
          {footer.closing[lang]}
        </p>

        <p className="text-cream/60 text-xs tracking-[0.2em] uppercase mb-2">
          {lang === "id" ? "Hormat kami," : "With love,"}
        </p>
        <h2
          className="text-cream text-4xl"
          style={{ fontFamily: "var(--font-great-vibes)" }}
        >
          {couple.groom.name} &amp; {couple.bride.name}
        </h2>

        <FloralDivider className="mt-8 mb-6 [&>div]:bg-cream/30 [&>svg_path]:fill-cream/40 [&>svg_circle]:fill-cream/40" />

        <p className="text-cream/40 text-[10px] tracking-widest">
          Made with love &middot; 2025
        </p>
      </div>
    </motion.footer>
  );
}
