"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";
import { useGuestName } from "@/lib/useGuestName";
import { couple, events, ui } from "@/content/invitation";
import { FloralCorner } from "@/components/ui/FloralCorner";

interface Props {
  onOpen: () => void;
}

export function Cover({ onOpen }: Props) {
  const { lang } = useLang();
  const guestName = useGuestName();
  const [exiting, setExiting] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleOpen = () => {
    setExiting(true);
    // Start music — user interaction satisfies autoplay policy
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
      audioRef.current.play().catch(() => {});
    }
    setTimeout(onOpen, 700);
  };

  const displayName = guestName || ui.defaultGuest[lang];

  return (
    <AnimatePresence>
      {!exiting ? (
        <motion.div
          key="cover"
          className="fixed inset-0 z-40 flex items-center justify-center"
          exit={{ opacity: 0, scale: 1.04, y: -30 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        >
          {/* Background photo */}
          <div className="absolute inset-0">
            <Image
              src="/images/cover.jpg"
              alt="Wedding cover photo"
              fill
              priority
              className="object-cover object-center"
              sizes="100vw"
              placeholder="blur"
              blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAABAAEDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABgUEB//EAB4QAAIBBAMAAAAAAAAAAAAAAAABAgMEERIhMf/EABUBAQEAAAAAAAAAAAAAAAAAAAAB/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8AmaW3VXnUYuqRYk7Nep35AABP/9k="
            />
            {/* dark overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
          </div>

          {/* Floral corners */}
          <FloralCorner
            position="top-left"
            size={100}
            className="absolute top-4 left-4 opacity-70"
          />
          <FloralCorner
            position="top-right"
            size={100}
            className="absolute top-4 right-4 opacity-70"
          />
          <FloralCorner
            position="bottom-left"
            size={100}
            className="absolute bottom-4 left-4 opacity-70"
          />
          <FloralCorner
            position="bottom-right"
            size={100}
            className="absolute bottom-4 right-4 opacity-70"
          />

          {/* Cover content */}
          <motion.div
            className="relative z-10 flex flex-col items-center justify-center text-center px-6 gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Dear guest */}
            <div className="text-cream/80 text-sm tracking-[0.2em] uppercase font-light">
              {ui.dearGuest[lang]}
            </div>
            <div className="text-cream text-xl font-semibold tracking-wide" style={{ fontFamily: "var(--font-cormorant)" }}>
              {displayName}
            </div>

            {/* Gold divider */}
            <div className="w-12 h-px bg-gold-muted my-1 opacity-80" />

            {/* The Wedding of */}
            <p className="text-cream/80 text-xs tracking-[0.35em] uppercase">
              {ui.theWeddingOf[lang]}
            </p>

            {/* Names */}
            <h1
              className="text-cream leading-none"
              style={{
                fontFamily: "var(--font-great-vibes)",
                fontSize: "clamp(2.8rem, 12vw, 4.5rem)",
                textShadow: "0 2px 16px rgba(0,0,0,0.4)",
              }}
            >
              {couple.groom.name}
              <span className="block text-4xl opacity-80" style={{ fontSize: "clamp(1.5rem, 6vw, 2.2rem)" }}>&amp;</span>
              {couple.bride.name}
            </h1>

            {/* Date */}
            <div className="w-12 h-px bg-gold-muted my-1 opacity-80" />
            <p
              className="text-cream/90 tracking-widest text-sm uppercase"
              style={{ fontFamily: "var(--font-cormorant)", letterSpacing: "0.2em" }}
            >
              {events.akad.day[lang]}, {events.akad.date}
            </p>

            {/* Open button */}
            <motion.button
              onClick={handleOpen}
              whileTap={{ scale: 0.96 }}
              className="mt-6 flex flex-col items-center gap-1 group focus:outline-none"
            >
              <span
                className="border border-cream/60 text-cream/90 text-xs tracking-[0.3em] uppercase px-8 py-3 rounded-full group-hover:bg-cream/10 transition-colors duration-200"
                style={{ fontFamily: "var(--font-eb-garamond)" }}
              >
                {ui.openInvitation[lang]}
              </span>
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="text-cream/50"
              >
                <ChevronDown size={16} />
              </motion.span>
            </motion.button>
          </motion.div>

          {/* Hidden audio element */}
          <audio ref={audioRef} loop preload="none" src="/music/background.mp3" />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
