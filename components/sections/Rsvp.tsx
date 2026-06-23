"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Loader2 } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { FloralDivider } from "@/components/ui/FloralDivider";
import { useLang } from "@/lib/LanguageContext";
import { useGuestName } from "@/lib/useGuestName";
import { ui } from "@/content/invitation";

type Status = "idle" | "loading" | "success" | "error";

interface WishItem {
  name: string;
  message: string;
  attendance: string;
}

export function Rsvp() {
  const { lang } = useLang();
  const guestName = useGuestName();

  const [name, setName] = useState(guestName || "");
  const [attendance, setAttendance] = useState<"yes" | "no" | "">("");
  const [guestCount, setGuestCount] = useState(1);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [wishes, setWishes] = useState<WishItem[]>([]);

  const endpoint = process.env.NEXT_PUBLIC_RSVP_ENDPOINT;

  const fetchWishes = async () => {
    if (!endpoint) return;
    try {
      const res = await fetch(endpoint);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) setWishes(data);
      }
    } catch {
      // graceful fallback — no list shown
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !attendance) return;
    setStatus("loading");
    try {
      const payload = {
        name: name.trim(),
        attendance,
        guestCount,
        message: message.trim(),
        submittedAt: new Date().toISOString(),
      };
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("Network error");
      }
      setStatus("success");
      fetchWishes();
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "w-full rounded-xl border border-sage-soft/50 bg-ivory px-4 py-2.5 text-sm text-text-body placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-sage transition";

  return (
    <SectionWrapper className="bg-cream-warm max-w-[480px] mx-auto">
      <div className="text-center mb-8">
        <p className="text-sage text-xs tracking-[0.3em] uppercase mb-1">{ui.rsvpTitle[lang]}</p>
        <FloralDivider />
      </div>

      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8 flex flex-col items-center gap-3"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.6 }}
            >
              <Heart size={36} className="text-gold-muted fill-gold-muted" />
            </motion.div>
            <p
              className="text-sage-deep text-lg"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              {ui.rsvpSuccess[lang]}
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Name */}
            <div>
              <label className="text-text-muted text-xs tracking-widest uppercase block mb-1">
                {ui.rsvpName[lang]}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === "id" ? "Nama lengkap" : "Full name"}
                className={inputClass}
                required
              />
            </div>

            {/* Attendance */}
            <div>
              <label className="text-text-muted text-xs tracking-widest uppercase block mb-2">
                {ui.rsvpAttendance[lang]}
              </label>
              <div className="flex gap-3">
                {(["yes", "no"] as const).map((val) => (
                  <label
                    key={val}
                    className={`flex-1 flex items-center justify-center gap-2 rounded-xl border py-2.5 text-sm cursor-pointer transition-colors ${
                      attendance === val
                        ? "border-sage-deep bg-sage-deep text-cream"
                        : "border-sage-soft/50 bg-ivory text-text-body hover:border-sage"
                    }`}
                  >
                    <input
                      type="radio"
                      className="sr-only"
                      value={val}
                      checked={attendance === val}
                      onChange={() => setAttendance(val)}
                    />
                    {val === "yes" ? ui.attending[lang] : ui.notAttending[lang]}
                  </label>
                ))}
              </div>
            </div>

            {/* Guest count */}
            {attendance === "yes" && (
              <div>
                <label className="text-text-muted text-xs tracking-widest uppercase block mb-1">
                  {ui.rsvpGuestCount[lang]}
                </label>
                <select
                  value={guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className={inputClass}
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Message */}
            <div>
              <label className="text-text-muted text-xs tracking-widest uppercase block mb-1">
                {ui.rsvpMessage[lang]}
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                placeholder={lang === "id" ? "Tuliskan ucapan & doa..." : "Write your wishes..."}
                className={`${inputClass} resize-none`}
              />
            </div>

            {status === "error" && (
              <p className="text-red-500 text-xs text-center">{ui.rsvpError[lang]}</p>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="flex items-center justify-center gap-2 w-full rounded-full bg-sage-deep text-cream py-3 text-sm tracking-widest uppercase hover:bg-sage transition-colors disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-muted"
            >
              {status === "loading" ? (
                <><Loader2 size={14} className="animate-spin" />{ui.rsvpLoading[lang]}</>
              ) : (
                ui.rsvpSubmit[lang]
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Wishes wall */}
      {wishes.length > 0 && (
        <div className="mt-10">
          <p className="text-sage text-xs tracking-[0.3em] uppercase text-center mb-4">
            {ui.wishesTitle[lang]}
          </p>
          <div className="flex flex-col gap-3 max-h-72 overflow-y-auto pr-1">
            {wishes.map((w, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-ivory rounded-xl px-4 py-3 border border-sage-soft/30"
              >
                <p className="text-text-body text-xs font-semibold">{w.name}</p>
                <p className="text-text-muted text-xs mt-0.5 italic">{w.message}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
