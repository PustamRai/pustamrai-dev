"use client";

import Image from "next/image";
import {
  FolderOpen,
  Home,
  Layers,
  Menu,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import { navLinks } from "@/data/nav-links";
import { SocialLinks } from "@/components/shared/social-links";
import { cn } from "@/lib/utils";

const iconByHref: Record<string, LucideIcon> = {
  "/#about": User,
  "/#skills": Layers,
  "/#projects": FolderOpen,
};

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setMounted(true);
      setYear(new Date().getFullYear());
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const close = useCallback((returnFocus = false) => {
    setOpen(false);
    if (returnFocus) {
      document.getElementById("mobile-menu-trigger")?.focus({ preventScroll: true });
    }
  }, []);

  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    root.dataset.mobileMenu = "open";
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close(true);
    };
    window.addEventListener("keydown", onKey);

    const onClick = (event: MouseEvent) => {
      const target = event.target as Element;
      if (target.closest("#mobile-menu-trigger")) return;
      if (target.closest(".app-shell")) close();
    };
    window.addEventListener("click", onClick);

    const focusId = requestAnimationFrame(() => {
      document.getElementById("mobile-menu-close")?.focus({ preventScroll: true });
    });

    return () => {
      delete root.dataset.mobileMenu;
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("click", onClick);
      cancelAnimationFrame(focusId);
    };
  }, [open, close]);

  return (
    <div className="md:hidden">
      <Button
        id="mobile-menu-trigger"
        variant="ghost"
        size="icon"
        className="rounded-full"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => (open ? close(true) : setOpen(true))}
      >
        {open ? <X /> : <Menu />}
      </Button>

      {mounted &&
        createPortal(
          <>
            <div
              aria-hidden
              onClick={() => close(true)}
              className={cn(
                "fixed inset-0 z-[60] bg-black/40 backdrop-blur-[2px] transition-opacity duration-500",
                open ? "opacity-100" : "pointer-events-none opacity-0"
              )}
            />

            <aside
              id="mobile-menu"
              aria-label="Mobile navigation"
              aria-hidden={!open}
              inert={!open}
              className={cn(
                "fixed inset-y-0 right-0 z-[80] flex h-dvh w-[280px] max-w-[85vw] flex-col rounded-l-[2.5rem] border-l border-border bg-popover shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                open ? "translate-x-0" : "pointer-events-none translate-x-full"
              )}
            >
              <div className="flex items-center gap-3.5 px-6 pt-[max(1.5rem,env(safe-area-inset-top))]">
                <div className="relative size-11 shrink-0 overflow-hidden rounded-full ring-1 ring-border">
                  <Image
                    src="/pustam-professional.jpg"
                    alt="Pustam Rai"
                    fill
                    sizes="44px"
                    className="object-cover object-top grayscale"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-base leading-tight font-medium text-foreground">
                    Pustam Rai
                  </p>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
                    Full-Stack Developer
                  </p>
                </div>
                <Button
                  id="mobile-menu-close"
                  variant="ghost"
                  size="icon"
                  className="rounded-full"
                  aria-label="Close menu"
                  onClick={() => close(true)}
                >
                  <X />
                </Button>
              </div>

              <nav aria-label="Mobile navigation" className="mt-8 flex flex-col gap-1 px-3">
                {[
                  { label: "Home", href: "/#top", icon: Home },
                  ...navLinks.map((link) => ({
                    label: link.label,
                    href: link.href,
                    icon: iconByHref[link.href] ?? FolderOpen,
                  })),
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      style={{ animationDelay: open ? `${index * 60}ms` : undefined }}
                      className={cn(
                        "flex items-center gap-3.5 rounded-xl px-4 py-3.5 text-[15px] font-medium text-foreground/90 transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                        open && "animate-in fade-in-0 slide-in-from-right-3 duration-300"
                      )}
                    >
                      <Icon className="size-5 text-muted-foreground" />
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-auto px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
                <p className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
                  Connect
                </p>
                <SocialLinks className="mt-4 flex gap-2.5 [&>a]:grid [&>a]:size-10 [&>a]:place-items-center [&>a]:rounded-full [&>a]:border [&>a]:border-border [&>a]:bg-card/60 [&>a]:text-muted-foreground [&>a]:transition-colors [&>a]:hover:bg-foreground [&>a]:hover:text-background" />
                <p className="mt-6 font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                  © {year ?? ""} Pustam Rai
                </p>
              </div>
            </aside>
          </>,
          document.body
        )}
    </div>
  );
}
