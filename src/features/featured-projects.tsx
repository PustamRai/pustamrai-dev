import { ProjectCard } from "@/components/shared/project-card";
import { projects } from "@/data/projects";

export function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-300 px-5 py-16 text-center sm:px-8 sm:py-24"
    >
      <div className="flex flex-col items-center gap-8">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Featured projects
        </h2>

        <div className="mx-auto grid w-full max-w-225 gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
