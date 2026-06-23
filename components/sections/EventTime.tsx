"use client";

import React from "react";
import { Clock, MapPin } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { FloralDivider } from "@/components/ui/FloralDivider";
import { FloralCorner } from "@/components/ui/FloralCorner";
import { useLang } from "@/lib/LanguageContext";
import { events, ui } from "@/content/invitation";

function EventCard({
  name,
  day,
  date,
  time,
  venue,
  address,
  delay,
}: {
  name: string;
  day: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  delay: number;
}) {
  return (
    <div
      className="relative bg-ivory rounded-2xl p-6 shadow-sm border border-sage-soft/30 text-center overflow-hidden"
      style={{ animationDelay: `${delay}s` }}
    >
      <FloralCorner position="top-left" size={52} className="absolute top-0 left-0 opacity-50" />
      <FloralCorner position="top-right" size={52} className="absolute top-0 right-0 opacity-50" />

      <h3
        className="text-sage-deep text-xl mb-1"
        style={{ fontFamily: "var(--font-cormorant)" }}
      >
        {name}
      </h3>
      <p className="text-text-muted text-xs tracking-widest uppercase mb-3">{day}, {date}</p>

      <div className="flex items-center justify-center gap-1.5 text-text-body text-sm mb-2">
        <Clock size={13} className="text-gold-muted" />
        {time}
      </div>
      <div className="flex flex-col items-center gap-0.5 text-text-body text-sm">
        <MapPin size={13} className="text-gold-muted" />
        <span className="font-medium">{venue}</span>
        <span className="text-text-muted text-xs">{address}</span>
      </div>
    </div>
  );
}

export function EventTime() {
  const { lang } = useLang();
  return (
    <SectionWrapper className="bg-cream max-w-[480px] mx-auto">
      <div className="text-center mb-8">
        <p className="text-sage text-xs tracking-[0.3em] uppercase mb-1">{ui.eventTitle[lang]}</p>
        <FloralDivider />
      </div>

      <div className="flex flex-col gap-5">
        <EventCard
          name={events.akad.name[lang]}
          day={events.akad.day[lang]}
          date={events.akad.date}
          time={events.akad.time}
          venue={events.akad.venue}
          address={events.akad.address}
          delay={0.1}
        />
        <EventCard
          name={events.resepsi.name[lang]}
          day={events.resepsi.day[lang]}
          date={events.resepsi.date}
          time={events.resepsi.time}
          venue={events.resepsi.venue}
          address={events.resepsi.address}
          delay={0.2}
        />
      </div>
    </SectionWrapper>
  );
}
