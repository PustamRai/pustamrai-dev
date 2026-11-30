import Image from "next/image";
import { FiGithub } from "react-icons/fi";
import { LuExternalLink } from "react-icons/lu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { Project } from "@/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <section className="group relative aspect-16/10 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <Image
        src={project.image}
        alt={project.title}
        fill
        sizes="(min-width: 640px) 450px, 90vw"
        className="object-fit transition-transform duration-500 group-hover:scale-105"
      />

      <div className="invisible absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/85 via-black/40 to-transparent p-6 text-left text-white opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 max-md:visible max-md:opacity-100 [@media(hover:none)]:visible [@media(hover:none)]:opacity-100">
        <h3 className="text-xl font-semibold">{project.title}</h3>
        <p className="mt-2 text-sm leading-6 text-white/85">{project.summary}</p>
        <div className="mt-4 flex items-center gap-3">
          <Tooltip>
                              <TooltipTrigger
                                render={
                                  <a
                                    href={project.github}
                                    aria-label={`${project.title} source code`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="rounded-full bg-white/15 p-3 transition-colors hover:bg-white/30 sm:p-2"
                                  />
                                }
                              >
                                <FiGithub className="size-5" />
                              </TooltipTrigger>
                              <TooltipContent>GitHub</TooltipContent>
                            </Tooltip>

                            <Tooltip>
                              <TooltipTrigger
                                render={
                                  <a
                                    href={project.website}
                                    aria-label={`${project.title} live site`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="rounded-full bg-white/15 p-3 transition-colors hover:bg-white/30 sm:p-2"
                                  />
                                }
                              >
                                <LuExternalLink className="size-5" />
                              </TooltipTrigger>
                              <TooltipContent>Live site</TooltipContent>
          </Tooltip>
        </div>
      </div>
    </section>
  );
}
