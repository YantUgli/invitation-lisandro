"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { FloralDivider } from "@/components/ui/FloralDivider";
import { useLang } from "@/lib/LanguageContext";
import { gallery, ui } from "@/content/invitation";

export function Gallery() {
  const { lang } = useLang();
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <SectionWrapper className="bg-ivory max-w-[480px] mx-auto">
      <div className="text-center mb-8">
        <p className="text-sage text-xs tracking-[0.3em] uppercase mb-1">{ui.galleryTitle[lang]}</p>
        <FloralDivider />
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {gallery.map((item, i) => (
          <motion.button
            key={item.src}
            onClick={() => setLightbox(i)}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            viewport={{ once: true }}
            className={`relative overflow-hidden rounded-xl shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-sage ${i === 0 ? "col-span-2 h-52" : "h-36"}`}
            aria-label={item.alt}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              className="object-cover hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 480px) 50vw, 220px"
              loading="lazy"
              placeholder="blur"
              blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAARCAABAAEDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABQYEB//EAB8QAAIBBAMBAAAAAAAAAAAAAAECAxEEEiExUf/EABQBAQAAAAAAAAAAAAAAAAAAAAD/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCf2zaI3VniQ5wEpbCTnkm5YAEn/9k="
            />
          </motion.button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-5 right-5 text-white/80 hover:text-white focus:outline-none"
              aria-label="Tutup"
            >
              <X size={28} />
            </button>
            <motion.div
              className="relative w-full max-w-sm aspect-[3/4] rounded-xl overflow-hidden"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={gallery[lightbox].src}
                alt={gallery[lightbox].alt}
                fill
                className="object-contain"
                sizes="480px"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
