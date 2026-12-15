import { projects } from "@/data/projects";
import { Reveal } from "@/components/motion/reveal";
import { ProjectCard } from "@/components/shared/project-card";
import { SectionHeading } from "@/components/shared/section-heading";

export function FeaturedProjects() {
  return (
    <section id="projects" className="mx-auto max-w-300 px-5 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <SectionHeading index="03" label="Projects" />
        <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Featured projects
          </h2>
          <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
            {String(projects.length).padStart(2, "0")} Projects
          </p>
        </div>
      </Reveal>

      <div className="mt-12 flex flex-col gap-16 sm:gap-20">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={index * 80}>
            <ProjectCard project={project} index={index} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
