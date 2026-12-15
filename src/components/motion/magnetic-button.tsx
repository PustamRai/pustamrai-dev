"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";

type MagneticButtonProps = {
  href: string;
  children: ReactNode;
  className?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
};

/**
 * Anchor that eases toward the cursor and springs back on leave,
 * using the same rAF-lerp pattern as MouseGlow. No animation library.
 */
export function MagneticButton({
  href,
  children,
  className,
  target,
  rel,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const frame = useRef(0);

  const tick = () => {
    const el = ref.current;
    if (!el) return;
    pos.current.x += (targetPos.current.x - pos.current.x) * 0.18;
    pos.current.y += (targetPos.current.y - pos.current.y) * 0.18;
    el.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;

    const dx = targetPos.current.x - pos.current.x;
    const dy = targetPos.current.y - pos.current.y;
    if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
      frame.current = requestAnimationFrame(tick);
    } else {
      frame.current = 0;
      if (targetPos.current.x === 0 && targetPos.current.y === 0) {
        el.style.transform = "";
      }
    }
  };

  const start = () => {
    if (!frame.current) frame.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, []);

  const onMouseMove = (event: MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    targetPos.current = {
      x: (event.clientX - (rect.left + rect.width / 2)) * 0.35,
      y: (event.clientY - (rect.top + rect.height / 2)) * 0.35,
    };
    start();
  };

  const onMouseLeave = () => {
    targetPos.current = { x: 0, y: 0 };
    start();
  };

  return (
    <a
      ref={ref}
      href={href}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
      className={className}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      {children}
    </a>
  );
}
