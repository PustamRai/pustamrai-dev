"use client";

import type { CSSProperties, MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Card with a soft radial spotlight that follows the cursor
 * (CSS custom properties + monochrome color-mix tint).
 */
export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const onMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <div
      onMouseMove={onMouseMove}
      className={cn("group/spotlight relative overflow-hidden", className)}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-100"
        style={
          {
            background:
              "radial-gradient(180px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--foreground) 8%, transparent), transparent 70%)",
          } as CSSProperties
        }
      />
      {children}
    </div>
  );
}
