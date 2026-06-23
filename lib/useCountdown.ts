"use client";

import { useState, useEffect } from "react";

export interface CountdownValues {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

export function useCountdown(targetDate: string): CountdownValues {
  const target = new Date(targetDate).getTime();

  const calc = (): CountdownValues => {
    const diff = target - Date.now();
    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
    }
    return {
      days: Math.floor(diff / 86_400_000),
      hours: Math.floor((diff % 86_400_000) / 3_600_000),
      minutes: Math.floor((diff % 3_600_000) / 60_000),
      seconds: Math.floor((diff % 60_000) / 1_000),
      isPast: false,
    };
  };

  const [values, setValues] = useState<CountdownValues>(calc);

  useEffect(() => {
    const id = setInterval(() => setValues(calc()), 1_000);
    return () => clearInterval(id);
  }, [target]);

  return values;
}
