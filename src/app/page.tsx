import { About } from "@/features/about";
import { Hero } from "@/features/hero";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <About />
    </main>
  );
}
