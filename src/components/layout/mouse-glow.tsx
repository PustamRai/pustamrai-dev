"use client";

import { useEffect, useRef } from "react";

export function MouseGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let started = false;
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;

    const tick = () => {
      if (document.documentElement.dataset.mobileMenu === "open") {
        el.style.opacity = "0";
        frame = 0;
        return;
      }
      const dx = targetX - x;
      const dy = targetY - y;
      x += dx * 0.12;
      y += dy * 0.12;

      const dark = document.documentElement.classList.contains("dark");
      const color = dark
        ? "rgba(250, 250, 250, 0.05)"
        : "rgba(23, 23, 23, 0.06)";
      el.style.background = `radial-gradient(600px circle at ${x}px ${y}px, ${color}, transparent 70%)`;
      el.style.mixBlendMode = dark ? "screen" : "multiply";
      el.style.opacity = "1";

      frame =
        Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5
          ? requestAnimationFrame(tick)
          : 0;
    };

    const onMove = (event: PointerEvent) => {
      if (document.documentElement.dataset.mobileMenu === "open") return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!started) {
        started = true;
        x = targetX;
        y = targetY;
      }
      if (!frame) frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-90 transition-opacity duration-300"
      style={{ opacity: 0 }}
    />
  );
}
