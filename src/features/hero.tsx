import Image from "next/image";
import { ArrowDown, ArrowRight, Plus } from "lucide-react";
import { SocialLinks } from "@/components/shared/social-links";
import { FlipText } from "@/components/motion/flip-text";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { Reveal } from "@/components/motion/reveal";
import { TiltedCard } from "@/components/motion/tilted-card";

const cornerClass =
  "absolute grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center text-muted-foreground/70";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden
        className="bg-dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]"
      />
      <div className="relative mx-auto grid max-w-300 items-center gap-14 px-5 pt-16 pb-20 sm:px-8 sm:pt-24 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card/60 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
              <span className="size-1.5 rounded-full bg-foreground motion-safe:animate-pulse" />
              Full-Stack Developer — Portfolio
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 text-6xl leading-[0.95] font-semibold tracking-[-0.03em] text-foreground sm:text-7xl lg:text-[5.5rem]">
              Pustam <span className="text-muted-foreground">Rai</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              I build responsive, accessible frontends with{" "}
              <FlipText
                className="font-semibold text-foreground"
                words={["React", "Next.js", "TypeScript"]}
              />{" "}
              and back them with Node.js, Express, MongoDB and PostgreSQL — from interface
              to API.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <MagneticButton
                href="#projects"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-4 text-[13px] font-medium whitespace-nowrap text-primary-foreground transition-colors hover:bg-primary/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none sm:h-12 sm:px-7 sm:text-sm"
              >
                View projects
                <ArrowDown className="size-4" />
              </MagneticButton>
              <MagneticButton
                href="#about"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-background/60 px-4 text-[13px] font-medium whitespace-nowrap text-foreground backdrop-blur transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none sm:h-12 sm:px-7 sm:text-sm"
              >
                More about me
                <ArrowRight className="size-4" />
              </MagneticButton>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <SocialLinks className="mt-10 flex items-center gap-3 [&>a]:grid [&>a]:size-11 [&>a]:place-items-center [&>a]:rounded-full [&>a]:border [&>a]:border-border [&>a]:bg-card/60 [&>a]:text-muted-foreground [&>a]:transition-colors [&>a]:hover:bg-foreground [&>a]:hover:text-background" />
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal delay={160}>
            <div className="relative mx-auto w-full max-w-sm rotate-2 transition-transform duration-500 hover:rotate-0 lg:max-w-md">
              <div
                aria-hidden
                className="absolute -inset-3 rounded-[2rem] border border-dashed border-border"
              />
              <span aria-hidden className={`${cornerClass} -top-3 -left-3`}>
                <Plus className="size-4" />
              </span>
              <span aria-hidden className={`${cornerClass} -top-3 -right-3`}>
                <Plus className="size-4" />
              </span>
              <span aria-hidden className={`${cornerClass} -bottom-3 -left-3`}>
                <Plus className="size-4" />
              </span>
              <span aria-hidden className={`${cornerClass} -bottom-3 -right-3`}>
                <Plus className="size-4" />
              </span>

              <TiltedCard className="rounded-[1.75rem]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-xl">
                  <Image
                    src="/pustam-professional.jpg"
                    alt="Pustam Rai"
                    fill
                    sizes="(min-width: 1024px) 448px, (min-width: 640px) 384px, 90vw"
                    quality={90}
                    priority
                    className="object-cover object-top grayscale transition-[filter] duration-500 group-hover/tilt:grayscale-0"
                  />
                  <span className="absolute bottom-4 left-4 rounded-full border border-border/60 bg-background/80 px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] text-foreground uppercase backdrop-blur">
                    Pustam Rai
                  </span>
                </div>
              </TiltedCard>

              <div className="absolute -bottom-5 -left-3 hidden -rotate-2 rounded-2xl border border-border bg-popover px-4 py-3 shadow-lg sm:block lg:-left-8">
                <p className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
                  Focus
                </p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  Interfaces → APIs
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
