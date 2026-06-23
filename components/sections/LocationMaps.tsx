"use client";

import React from "react";
import { ExternalLink } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { FloralDivider } from "@/components/ui/FloralDivider";
import { useLang } from "@/lib/LanguageContext";
import { events, ui } from "@/content/invitation";

function MapCard({
  title,
  embedUrl,
  mapsLink,
  openLabel,
}: {
  title: string;
  embedUrl: string;
  mapsLink: string;
  openLabel: string;
}) {
  return (
    <div className="rounded-2xl overflow-hidden border border-sage-soft/30 shadow-sm">
      <p
        className="text-center text-sage-deep text-base py-3 bg-ivory"
        style={{ fontFamily: "var(--font-cormorant)" }}
      >
        {title}
      </p>
      <iframe
        src={embedUrl}
        width="100%"
        height="220"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={title}
        className="block"
      />
      <div className="bg-ivory px-4 py-3 flex justify-center">
        <a
          href={mapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-sage-deep text-sm border border-sage rounded-full px-5 py-2 hover:bg-sage hover:text-cream transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-deep"
        >
          <ExternalLink size={13} />
          {openLabel}
        </a>
      </div>
    </div>
  );
}

export function LocationMaps() {
  const { lang } = useLang();
  return (
    <SectionWrapper className="bg-cream-warm max-w-[480px] mx-auto">
      <div className="text-center mb-8">
        <p className="text-sage text-xs tracking-[0.3em] uppercase mb-1">
          {lang === "id" ? "Lokasi" : "Location"}
        </p>
        <FloralDivider />
      </div>

      <div className="flex flex-col gap-5">
        <MapCard
          title={events.akad.name[lang]}
          embedUrl={events.akad.mapsEmbed}
          mapsLink={events.akad.mapsLink}
          openLabel={ui.openMaps[lang]}
        />
        <MapCard
          title={events.resepsi.name[lang]}
          embedUrl={events.resepsi.mapsEmbed}
          mapsLink={events.resepsi.mapsLink}
          openLabel={ui.openMaps[lang]}
        />
      </div>
    </SectionWrapper>
  );
}
