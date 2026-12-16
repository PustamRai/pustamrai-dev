import { Marquee } from "@/components/motion/marquee";
import { About } from "@/features/about";
import { FeaturedProjects } from "@/features/featured-projects";
import { Hero } from "@/features/hero";
import { TechStack } from "@/features/tech-stack";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Marquee
        items={[
          "React",
          "Next.js",
          "TypeScript",
          "Node.js",
          "Express",
          "MongoDB",
          "PostgreSQL",
          "Tailwind CSS",
          "shadcn/ui",
        ]}
      />
      <About />
      <TechStack />
      <FeaturedProjects />
    </main>
  );
}
