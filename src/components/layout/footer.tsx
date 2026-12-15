import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUp } from "lucide-react";
import { navLinks } from "@/data/nav-links";
import { SocialLinks } from "@/components/shared/social-links";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { Reveal } from "@/components/motion/reveal";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-300 px-5 pt-14 pb-10 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1fr_auto]">
          <div className="min-w-0">
            <h2 className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
              Navigate
            </h2>
            <nav
              aria-label="Footer navigation"
              className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm text-muted-foreground sm:gap-x-6"
            >
              <Link
                href="/#top"
                className="transition-colors hover:text-foreground"
              >
                Home
              </Link>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="min-w-0 md:justify-self-end">
            <h2 className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
              Connect
            </h2>
            <SocialLinks className="mt-5 flex flex-wrap gap-2.5 [&>a]:grid [&>a]:size-10 [&>a]:place-items-center [&>a]:rounded-full [&>a]:border [&>a]:border-border [&>a]:bg-card/60 [&>a]:transition-colors [&>a]:hover:bg-foreground [&>a]:hover:text-background" />
          </div>
        </div>

        <Reveal className="mt-14 overflow-hidden">
          <p
            aria-hidden
            className="text-center text-[12.5vw] leading-none font-semibold tracking-[-0.04em] whitespace-nowrap text-foreground/8 select-none lg:text-[10rem]"
          >
            PUSTAM RAI
          </p>
        </Reveal>

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-border pt-6">
          <p className="text-xs text-muted-foreground sm:text-sm">
            © {year} Pustam Rai. All rights reserved.
          </p>
          <MagneticButton
            href="#top"
            ariaLabel="Back to top"
            className="grid size-11 shrink-0 place-items-center rounded-full border border-border bg-card/60 text-foreground transition-colors hover:bg-foreground hover:text-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
          >
            <ArrowUp className="size-4" />
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
