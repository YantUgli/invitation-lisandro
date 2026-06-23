import React from "react";

interface Props {
  className?: string;
}

export function FloralDivider({ className = "" }: Props) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      {/* left line */}
      <div className="flex-1 h-px bg-sage-soft/60" />
      {/* floral motif */}
      <svg
        width="48"
        height="20"
        viewBox="0 0 48 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M24 10 C20 4, 12 2, 8 6 C12 8, 18 8, 24 10 Z"
          fill="#A8B5A0"
          opacity="0.7"
        />
        <path
          d="M24 10 C28 4, 36 2, 40 6 C36 8, 30 8, 24 10 Z"
          fill="#A8B5A0"
          opacity="0.7"
        />
        <path
          d="M24 10 C20 16, 12 18, 8 14 C12 12, 18 12, 24 10 Z"
          fill="#A8B5A0"
          opacity="0.5"
        />
        <path
          d="M24 10 C28 16, 36 18, 40 14 C36 12, 30 12, 24 10 Z"
          fill="#A8B5A0"
          opacity="0.5"
        />
        <circle cx="24" cy="10" r="2.5" fill="#B89B6E" opacity="0.8" />
        {/* small flowers on sides */}
        <circle cx="4" cy="10" r="1.5" fill="#B89B6E" opacity="0.5" />
        <circle cx="44" cy="10" r="1.5" fill="#B89B6E" opacity="0.5" />
      </svg>
      {/* right line */}
      <div className="flex-1 h-px bg-sage-soft/60" />
    </div>
  );
}
