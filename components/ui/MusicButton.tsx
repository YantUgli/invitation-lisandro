"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Music, VolumeX } from "lucide-react";

interface Props {
  playing: boolean;
  onToggle: () => void;
}

export function MusicButton({ playing, onToggle }: Props) {
  return (
    <motion.button
      onClick={onToggle}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5 }}
      className="fixed bottom-6 right-5 z-50 w-11 h-11 rounded-full bg-sage-deep/90 text-cream flex items-center justify-center shadow-lg backdrop-blur-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-muted"
      aria-label={playing ? "Matikan musik" : "Putar musik"}
    >
      <AnimatePresence mode="wait">
        {playing ? (
          <motion.span
            key="music"
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          >
            <Music size={18} />
          </motion.span>
        ) : (
          <motion.span key="mute" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <VolumeX size={18} />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
