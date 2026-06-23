import React from "react";

type Position = "top-left" | "top-right" | "bottom-left" | "bottom-right";

interface Props {
  position?: Position;
  size?: number;
  className?: string;
}

const rotations: Record<Position, string> = {
  "top-left": "rotate-0",
  "top-right": "rotate-90",
  "bottom-right": "rotate-180",
  "bottom-left": "rotate-270",
};

export function FloralCorner({ position = "top-left", size = 80, className = "" }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${rotations[position]} ${className}`}
      aria-hidden="true"
    >
      {/* stem lines */}
      <path d="M0 0 Q30 0 30 30" stroke="#A8B5A0" strokeWidth="1" fill="none" opacity="0.6" />
      <path d="M0 0 Q0 30 30 30" stroke="#A8B5A0" strokeWidth="1" fill="none" opacity="0.4" />
      {/* leaves */}
      <path d="M5 0 C10 10, 20 10, 25 5 C15 2, 8 3, 5 0Z" fill="#A8B5A0" opacity="0.5" />
      <path d="M0 5 C10 10, 10 20, 5 25 C2 15, 3 8, 0 5Z" fill="#A8B5A0" opacity="0.4" />
      <path d="M12 0 C16 8, 22 8, 26 3 C18 1, 13 2, 12 0Z" fill="#7D8F76" opacity="0.3" />
      <path d="M0 12 C8 16, 8 22, 3 26 C1 18, 2 13, 0 12Z" fill="#7D8F76" opacity="0.3" />
      {/* flower at corner joint */}
      <circle cx="30" cy="30" r="4" fill="#B89B6E" opacity="0.6" />
      <circle cx="30" cy="30" r="2" fill="#B89B6E" opacity="0.9" />
      {/* petal dots */}
      <circle cx="24" cy="28" r="1.5" fill="#A8B5A0" opacity="0.6" />
      <circle cx="32" cy="24" r="1.5" fill="#A8B5A0" opacity="0.6" />
      <circle cx="34" cy="34" r="1.5" fill="#A8B5A0" opacity="0.6" />
      <circle cx="26" cy="36" r="1.5" fill="#A8B5A0" opacity="0.6" />
    </svg>
  );
}
