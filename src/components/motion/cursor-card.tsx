"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

type CursorCardProps = {
  children: ReactNode;
  previewTitle: string;
  previewDescription: string;
  previewImage?: string;
  previewTag?: string;
  className?: string;
};

/**
 * Inline term with a cursor-tracking preview card (Vengeance Cursor Card style).
 * Follows the pointer with an rAF lerp on fine pointers; opens statically
 * from the element position on keyboard focus. Touch does nothing.
 */
export function CursorCard({
  children,
  previewTitle,
  previewDescription,
  previewImage,
  previewTag,
  className,
}: CursorCardProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const frame = useRef(0);
  const started = useRef(false);
  const reduceMotion = useRef(false);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, []);

  const tick = () => {
    const el = previewRef.current;
    if (!el) return;
    if (reduceMotion.current) {
      pos.current = { ...target.current };
    } else {
      pos.current.x += (target.current.x - pos.current.x) * 0.18;
      pos.current.y += (target.current.y - pos.current.y) * 0.18;
    }
    const flipX = target.current.x > window.innerWidth - 300;
    const offsetX = flipX ? -272 : 16;
    const offsetY = 16;
    el.style.transform = `translate3d(${pos.current.x + offsetX}px, ${pos.current.y + offsetY}px, 0)`;

    const dx = target.current.x - pos.current.x;
    const dy = target.current.y - pos.current.y;
    if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
      frame.current = requestAnimationFrame(tick);
    } else {
      frame.current = 0;
    }
  };

  const start = () => {
    if (!frame.current) frame.current = requestAnimationFrame(tick);
  };

  const openAt = (x: number, y: number) => {
    target.current = { x, y };
    if (!started.current) {
      pos.current = { x, y };
      started.current = true;
    }
    setOpen(true);
    start();
  };

  const close = () => {
    setOpen(false);
    started.current = false;
  };

  const onMouseMove = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      reduceMotion.current = true;
    }
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    openAt(event.clientX, event.clientY);
  };

  const onFocus = () => {
    const el = ref.current;
    if (!el) return;
    reduceMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const rect = el.getBoundingClientRect();
    openAt(rect.left, rect.bottom);
  };

  return (
    <>
      <button
        ref={ref}
        type="button"
        onMouseMove={onMouseMove}
        onMouseLeave={close}
        onFocus={onFocus}
        onBlur={close}
        onKeyDown={(event) => {
          if (event.key === "Escape") close();
        }}
        className={cn(
          "cursor-pointer rounded-sm font-medium text-foreground underline decoration-dotted decoration-muted-foreground/60 underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-ring",
          className
        )}
      >
        {children}
      </button>
      {mounted &&
        createPortal(
          <div
            ref={previewRef}
            aria-hidden
            className={cn(
              "pointer-events-none fixed top-0 left-0 z-[60] transition-opacity duration-200",
              open ? "opacity-100" : "opacity-0"
            )}
          >
            <div
              className={cn(
                "w-64 rounded-2xl border border-border bg-popover p-3 shadow-xl transition-transform duration-200",
                open ? "scale-100" : "scale-95"
              )}
            >
              {previewImage && (
                <div className="relative mb-3 aspect-video overflow-hidden rounded-lg border border-border">
                  <Image
                    src={previewImage}
                    alt=""
                    fill
                    sizes="256px"
                    className="object-cover"
                  />
                </div>
              )}
              <p className="text-sm font-medium text-foreground">{previewTitle}</p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                {previewDescription}
              </p>
              {previewTag && (
                <p className="mt-2 font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
                  {previewTag}
                </p>
              )}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
