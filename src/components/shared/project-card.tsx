
import Link from "next/link";
import type { Project } from "@/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="block rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
    >
      <h3 className="text-lg font-semibold text-foreground">{project.title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        {project.summary}
      </p>
      <p className="mt-5 text-xs text-muted-foreground">
        {project.stack.join(", ")}
      </p>
    </Link>
  );
}
