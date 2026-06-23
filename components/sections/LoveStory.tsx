"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { FloralDivider } from "@/components/ui/FloralDivider";
import { useLang } from "@/lib/LanguageContext";
import { loveStory, ui } from "@/content/invitation";

export function LoveStory() {
  const { lang } = useLang();
  return (
    <SectionWrapper className="bg-ivory max-w-[480px] mx-auto">
      <div className="text-center mb-8">
        <p className="text-sage text-xs tracking-[0.3em] uppercase mb-1">{ui.loveStoryTitle[lang]}</p>
        <FloralDivider />
      </div>

      <div className="relative">
        {/* vertical line */}
        <div className="absolute left-4 top-2 bottom-2 w-px bg-sage-soft/50" />

        <div className="flex flex-col gap-10 pl-12">
          {loveStory.map((item, i) => (
            <motion.div
              key={item.id}
              className="relative"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              {/* dot on timeline */}
              <div className="absolute -left-[2.55rem] top-1 w-3 h-3 rounded-full bg-gold-muted border-2 border-cream shadow" />

              <p className="text-text-muted text-xs tracking-widest uppercase mb-1">{item.id}</p>
              <h3
                className="text-sage-deep text-lg mb-2"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {item.title[lang]}
              </h3>
              <p className="text-text-body text-sm leading-relaxed mb-3">
                {item.description[lang]}
              </p>
              {item.photo && (
                <div className="relative h-44 rounded-xl overflow-hidden shadow-md">
                  <Image
                    src={item.photo}
                    alt={item.title[lang]}
                    fill
                    className="object-cover"
                    sizes="(max-width: 480px) 100vw, 400px"
                    placeholder="blur"
                    blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAARCAABAAEDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABQYEB//EAB8QAAIBBAMBAAAAAAAAAAAAAAECAxEEEiExUf/EABQBAQAAAAAAAAAAAAAAAAAAAAD/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCf2zaI3VniQ5wEpbCTnkm5YAEn/9k="
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
