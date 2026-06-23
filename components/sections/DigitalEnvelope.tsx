"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Gift } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { FloralDivider } from "@/components/ui/FloralDivider";
import { useLang } from "@/lib/LanguageContext";
import { bankAccounts, giftAddress, ui } from "@/content/invitation";

function AccountCard({
  bank,
  accountNumber,
  accountName,
  copyLabel,
  copiedLabel,
}: {
  bank: string;
  accountNumber: string;
  accountName: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-ivory rounded-2xl px-5 py-4 border border-sage-soft/30 shadow-sm flex items-center justify-between gap-3">
      <div>
        <p className="text-sage text-xs tracking-widest uppercase font-semibold">{bank}</p>
        <p className="text-text-body font-semibold text-base tracking-wider">{accountNumber}</p>
        <p className="text-text-muted text-xs">{accountName}</p>
      </div>
      <button
        onClick={handleCopy}
        className="flex items-center gap-1 text-xs border border-sage rounded-full px-3 py-1.5 text-sage-deep hover:bg-sage hover:text-cream transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-deep shrink-0"
        aria-label={`Salin nomor ${bank}`}
      >
        {copied ? <Check size={12} /> : <Copy size={12} />}
        {copied ? copiedLabel : copyLabel}
      </button>
    </div>
  );
}

export function DigitalEnvelope() {
  const { lang } = useLang();
  return (
    <SectionWrapper className="bg-cream max-w-[480px] mx-auto">
      <div className="text-center mb-8">
        <p className="text-sage text-xs tracking-[0.3em] uppercase mb-1">{ui.giftTitle[lang]}</p>
        <FloralDivider />
        <Gift size={24} className="mx-auto mt-4 text-gold-muted" />
      </div>

      <div className="flex flex-col gap-3 mb-6">
        {bankAccounts.map((acc) => (
          <AccountCard
            key={acc.bank}
            bank={acc.bank}
            accountNumber={acc.accountNumber}
            accountName={acc.accountName}
            copyLabel={ui.giftCopy[lang]}
            copiedLabel={ui.giftCopied[lang]}
          />
        ))}
      </div>

      <div className="bg-cream-warm rounded-xl p-4 border border-sage-soft/30 text-center">
        <p className="text-text-muted text-xs tracking-widest uppercase mb-1">
          {lang === "id" ? "Alamat Pengiriman Kado" : "Gift Delivery Address"}
        </p>
        <p className="text-text-body text-sm font-medium">{giftAddress.recipient}</p>
        <p className="text-text-muted text-xs mt-1 leading-relaxed">{giftAddress[lang]}</p>
      </div>
    </SectionWrapper>
  );
}
