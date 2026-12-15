"use client";

import type { CSSProperties, MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

type TiltedCardProps = {
  children: ReactNode;
  className?: string;
  /** Maximum tilt in degrees on each axis. */
  maxTilt?: number;
};

/**
 * Perspective tilt toward the cursor with a soft moving glare.
 * Vanilla mousemove handling; disabled on touch and reduced motion.
 */
export function TiltedCard({ children, className, maxTilt = 6 }: TiltedCardProps) {
  const onMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    el.style.setProperty("--gx", `${px * 100}%`);
    el.style.setProperty("--gy", `${py * 100}%`);
    el.style.transform = `perspective(900px) rotateX(${-(py - 0.5) * 2 * maxTilt}deg) rotateY(${(px - 0.5) * 2 * maxTilt}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const onMouseLeave = (event: MouseEvent<HTMLDivElement>) => {
    event.currentTarget.style.transform = "";
  };

  return (
    <div
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={cn(
        "group/tilt relative transition-transform duration-300 ease-out will-change-transform [transform-style:preserve-3d]",
        className
      )}
    >
      {children}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
        style={
          {
            background:
              "radial-gradient(320px circle at var(--gx, 50%) var(--gy, 50%), color-mix(in srgb, var(--foreground) 10%, transparent), transparent 70%)",
          } as CSSProperties
        }
      />
    </div>
  );
}
