import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { MagneticButton } from "@/components/motion/magnetic-button";
import type { Project } from "@/types";

type ProjectCardProps = {
  project: Project;
  index: number;
};

const linkFocus =
  "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none";

export function ProjectCard({ project, index }: ProjectCardProps) {
  const flipped = index % 2 === 1;

  return (
    <article className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <div className={`relative pt-4 lg:col-span-7 ${flipped ? "lg:order-2" : ""}`}>
        <div
          aria-hidden
          className="absolute top-0 left-6 grid h-5 w-32 place-items-center rounded-t-xl border border-b-0 border-border bg-card"
        >
          <span className="font-mono text-[9px] tracking-[0.2em] text-muted-foreground uppercase">
            Project {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <div className="relative rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-6">
          <div className="relative aspect-[16/10]">
            <div
              aria-hidden
              className="absolute inset-0 translate-x-3 rotate-[2.5deg] rounded-xl border border-border bg-muted transition-transform duration-500 group-hover:rotate-[4deg] group-hover:translate-x-4"
            />
            <div
              aria-hidden
              className="absolute inset-0 -translate-x-2 -rotate-[1.5deg] rounded-xl border border-border bg-secondary transition-transform duration-500 group-hover:-rotate-[2.5deg] group-hover:-translate-x-3"
            />
            <div className="relative z-10 h-full overflow-hidden rounded-xl border border-border shadow-md">
              <Image
                src={project.image}
                alt={`${project.title} screenshot`}
                fill
                sizes="(min-width: 1024px) 700px, 90vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </div>

      <div className={`lg:col-span-5 ${flipped ? "lg:order-1" : ""}`}>
        <p className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
          {String(index + 1).padStart(2, "0")} — Featured project
        </p>
        <h3 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {project.title}
        </h3>
        <p className="mt-3 leading-7 text-muted-foreground">{project.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} stack`}>
          {project.stack.map((item) => (
            <li
              key={item}
              className="rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] tracking-[0.08em] text-muted-foreground uppercase"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <MagneticButton
            href={project.website}
            target="_blank"
            rel="noreferrer"
            ariaLabel={`${project.title} live site (opens in a new tab)`}
            className={`inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80 ${linkFocus}`}
          >
            Live site
            <ArrowUpRight className="size-4" />
          </MagneticButton>
          <MagneticButton
            href={project.github}
            target="_blank"
            rel="noreferrer"
            ariaLabel={`${project.title} source code on GitHub (opens in a new tab)`}
            className={`inline-flex h-11 items-center gap-2 rounded-full border border-border bg-background/60 px-6 text-sm font-medium text-foreground backdrop-blur transition-colors hover:bg-accent ${linkFocus}`}
          >
            <FiGithub className="size-4" />
            GitHub
          </MagneticButton>
        </div>
      </div>
    </article>
  );
}
