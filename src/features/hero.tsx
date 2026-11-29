import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { SocialLinks } from "@/components/shared/social-links";

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto max-w-300 px-5 py-16 text-center sm:px-8 sm:py-24"
    >
      <div className="flex flex-col items-center gap-8">
        <div className="relative size-24 shrink-0 overflow-hidden rounded-full bg-card ring-8 ring-accent/60 sm:size-32">
          <Image
            src="/pustamrai.jpg"
            alt="Pustam Rai"
            fill
            sizes="(min-width: 640px) 128px, 96px"
            quality={90}
            priority
            className="object-cover object-top"
            />
        </div>

        <div className="mx-auto max-w-180">
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Pustam Rai
          </h1>
          <p className="mt-3 text-lg text-muted-foreground sm:text-xl">
            Full Stack Software Developer
          </p>
          <p className="mt-6 text-base leading-7 text-foreground/80 sm:text-lg sm:leading-8">
            I build responsive, accessible frontends with React, Next.js and
            TypeScript, and back them with Node.js, Express and MongoDB.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#projects" className={buttonVariants()}>
              View projects
            </a>
            <a
              href="#contact"
              className={buttonVariants({ variant: "outline" })}
            >
              Get in touch
            </a>
          </div>
          <SocialLinks className="mt-8 flex items-center justify-center gap-4" />
        </div>
      </div>
    </section>
  );
}
