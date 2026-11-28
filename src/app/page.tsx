import { About } from "@/features/about";
import { Hero } from "@/features/hero";
import { TechStack } from "@/features/tech-stack";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <About />
      <TechStack />
    </main>
  );
}
