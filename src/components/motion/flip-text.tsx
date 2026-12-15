"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type FlipTextProps = {
  words: string[];
  className?: string;
  intervalMs?: number;
};

/**
 * Cycles through words with a rise/fade entrance (tw-animate-css).
 * Static first word when reduced motion is preferred.
 */
export function FlipText({ words, className, intervalMs = 2200 }: FlipTextProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(
      () => setIndex((current) => (current + 1) % words.length),
      intervalMs
    );
    return () => clearInterval(id);
  }, [words.length, intervalMs]);

  if (words.length === 0) return null;

  return (
    <span className={cn("relative inline-flex align-bottom", className)}>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden className="inline-flex overflow-hidden">
        <span
          key={index}
          className="animate-in fade-in-0 slide-in-from-bottom-2 -mb-[0.14em] inline-block pb-[0.14em] duration-300"
        >
          {words[index]}
        </span>
      </span>
    </span>
  );
}
