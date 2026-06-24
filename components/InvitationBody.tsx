"use client";

import React, { useRef, useState } from "react";
import { OpeningQuote } from "@/components/sections/OpeningQuote";
import { Couple } from "@/components/sections/Couple";
import { LoveStory } from "@/components/sections/LoveStory";
import { Countdown } from "@/components/sections/Countdown";
import { EventTime } from "@/components/sections/EventTime";
import { LocationMaps } from "@/components/sections/LocationMaps";
import { Gallery } from "@/components/sections/Gallery";
import { DigitalEnvelope } from "@/components/sections/DigitalEnvelope";
import { Rsvp } from "@/components/sections/Rsvp";
import { FooterSection } from "@/components/sections/FooterSection";
import { Cover } from "@/components/Cover";
import { MusicButton } from "@/components/ui/MusicButton";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { LanguageProvider } from "@/lib/LanguageContext";

export function InvitationBody() {
  const [opened, setOpened] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  // Audio lives here so it persists after Cover unmounts
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleOpen = () => {
    setOpened(true);
    setMusicPlaying(true);
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => {});
      setMusicPlaying(true);
    } else {
      audio.pause();
      setMusicPlaying(false);
    }
  };

  return (
    <LanguageProvider>
      {/* Persistent audio — survives Cover unmount */}
      <audio
        ref={audioRef}
        loop
        preload="none"
        src="/music/Teman-hidup.mp3"
        style={{ display: "none" }}
      />

      {/* Cover — fixed overlay, shown until opened */}
      {!opened && <Cover onOpen={handleOpen} audioRef={audioRef} />}

      {/* Language toggle — visible after open */}
      {opened && <LanguageToggle />}

      {/* Music button — visible after open */}
      {opened && <MusicButton playing={musicPlaying} onToggle={toggleMusic} />}

      {/* Invitation content — locked until cover opens */}
      <div
        className={`relative min-h-screen transition-opacity duration-700 ${opened ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      >
        {/* Desktop phone-frame wrapper */}
        <div className="mx-auto w-full max-w-120 min-h-screen bg-cream shadow-2xl">
          <OpeningQuote />
          <Couple />
          <LoveStory />
          <Countdown />
          <EventTime />
          <LocationMaps />
          <Gallery />
          <DigitalEnvelope />
          <Rsvp />
          <FooterSection />
        </div>

        {/* Desktop sidebar background */}
        <div className="fixed inset-0 -z-10 hidden lg:block bg-sage/10" />
      </div>
    </LanguageProvider>
  );
}
