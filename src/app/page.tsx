import { About } from "@/features/about";
import { Contact } from "@/features/contact";
import { FeaturedProjects } from "@/features/featured-projects";
import { Hero } from "@/features/hero";
import { TechStack } from "@/features/tech-stack";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <About />
      <TechStack />
      <FeaturedProjects />
      <Contact />
    </main>
  );
}
