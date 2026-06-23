"use client";

import React from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { FloralDivider } from "@/components/ui/FloralDivider";
import { useLang } from "@/lib/LanguageContext";
import { useCountdown } from "@/lib/useCountdown";
import { weddingDate, ui } from "@/content/invitation";

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className="w-16 h-16 rounded-xl bg-ivory shadow-md flex items-center justify-center text-sage-deep font-bold text-2xl border border-sage-soft/40"
        style={{ fontFamily: "var(--font-cormorant)" }}
      >
        {String(value).padStart(2, "0")}
      </div>
      <span className="text-text-muted text-[10px] tracking-widest uppercase">{label}</span>
    </div>
  );
}

export function Countdown() {
  const { lang } = useLang();
  const { days, hours, minutes, seconds, isPast } = useCountdown(weddingDate);

  return (
    <SectionWrapper className="bg-cream-warm text-center max-w-[480px] mx-auto">
      <p className="text-sage text-xs tracking-[0.3em] uppercase mb-1">{ui.countdownTitle[lang]}</p>
      <FloralDivider className="mb-8" />

      {isPast ? (
        <p
          className="text-sage-deep text-xl italic"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          {lang === "id" ? "Semoga hari bahagia telah berlangsung indah." : "May the happy day have been beautiful."}
        </p>
      ) : (
        <div className="flex justify-center gap-3">
          <TimeUnit value={days} label={ui.days[lang]} />
          <TimeUnit value={hours} label={ui.hours[lang]} />
          <TimeUnit value={minutes} label={ui.minutes[lang]} />
          <TimeUnit value={seconds} label={ui.seconds[lang]} />
        </div>
      )}
    </SectionWrapper>
  );
}
