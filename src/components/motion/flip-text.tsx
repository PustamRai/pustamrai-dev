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
 * All words share one grid cell, so the slot is always as wide as the
 * longest word and surrounding text never reflows. Static first word
 * under reduced motion.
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
      <span aria-hidden className="inline-grid overflow-hidden">
        {words.map((word, i) => (
          <span
            key={`${word}-${i}`}
            style={{ gridArea: "1 / 1" }}
            className={cn(
              "-mb-[0.14em] pb-[0.14em] whitespace-nowrap",
              i === index
                ? "animate-in fade-in-0 slide-in-from-bottom-2 duration-300"
                : "invisible"
            )}
          >
            {word}
          </span>
        ))}
      </span>
    </span>
  );
}
