"use client";

import { useSearchParams } from "next/navigation";

export function useGuestName(): string {
  const params = useSearchParams();
  const raw = params.get("to");
  if (!raw) return "";
  try {
    return decodeURIComponent(raw).trim();
  } catch {
    return raw.trim();
  }
}
