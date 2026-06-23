"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { AtSign } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { FloralDivider } from "@/components/ui/FloralDivider";
import { useLang } from "@/lib/LanguageContext";
import { couple, ui } from "@/content/invitation";

function PersonCard({
  name,
  fullName,
  parent,
  instagram,
  photo,
  delay,
}: {
  name: string;
  fullName: string;
  parent: string;
  instagram: string;
  photo: string;
  delay: number;
}) {
  return (
    <motion.div
      className="flex flex-col items-center gap-3 text-center"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
    >
      <div className="relative w-36 h-36 rounded-full overflow-hidden border-4 border-sage-soft shadow-md">
        <Image
          src={photo}
          alt={name}
          fill
          className="object-cover"
          sizes="144px"
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAARCAABAAEDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABQYEB//EAB8QAAIBBAMBAAAAAAAAAAAAAAECAxEEEiExUf/EABQBAQAAAAAAAAAAAAAAAAAAAAD/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCf2zaI3VniQ5wEpbCTnkm5YAEn/9k="
        />
      </div>
      <h3
        className="text-sage-deep text-2xl"
        style={{ fontFamily: "var(--font-great-vibes)" }}
      >
        {name}
      </h3>
      <p
        className="text-text-body text-sm font-medium"
        style={{ fontFamily: "var(--font-cormorant)" }}
      >
        {fullName}
      </p>
      <p className="text-text-muted text-xs leading-relaxed max-w-[200px]">{parent}</p>
      <a
        href={`https://instagram.com/${instagram.replace("@", "")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1.5 text-sage text-xs hover:text-sage-deep transition-colors"
        aria-label={`Instagram ${name}`}
      >
        <AtSign size={12} />
        {instagram}
      </a>
    </motion.div>
  );
}

export function Couple() {
  const { lang } = useLang();
  return (
    <SectionWrapper className="bg-cream-warm text-center max-w-[480px] mx-auto">
      <p className="text-sage text-xs tracking-[0.3em] uppercase mb-1">{ui.coupleTitle[lang]}</p>
      <h2
        className="text-sage-deep mb-8"
        style={{ fontFamily: "var(--font-cormorant)", fontSize: "2rem" }}
      >
        {couple.groom.name} &amp; {couple.bride.name}
      </h2>

      <div className="flex flex-col items-center gap-10">
        <PersonCard
          name={couple.groom.name}
          fullName={couple.groom.fullName}
          parent={couple.groom.parent}
          instagram={couple.groom.instagram}
          photo={couple.groom.photo}
          delay={0.1}
        />
        <FloralDivider />
        <PersonCard
          name={couple.bride.name}
          fullName={couple.bride.fullName}
          parent={couple.bride.parent}
          instagram={couple.bride.instagram}
          photo={couple.bride.photo}
          delay={0.2}
        />
      </div>
    </SectionWrapper>
  );
}
