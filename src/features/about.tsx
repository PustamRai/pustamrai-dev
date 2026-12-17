import { CursorCard } from "@/components/motion/cursor-card";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

const rowClass =
  "grid gap-2 border-b border-border py-6 sm:grid-cols-[180px_1fr] sm:gap-6";

export function About() {
  return (
    <section
      id="about"
      className="mx-auto grid max-w-300 gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12"
    >
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-32">
          <Reveal>
            <SectionHeading index="01" label="About" />
            <h2 className="mt-5 text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl">
              From interface to API, one coherent product.
            </h2>
            <p className="mt-4 font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
              Interface → API → Data
            </p>
          </Reveal>
        </div>
      </div>

      <div className="lg:col-span-8">
        <Reveal>
          <p className="text-2xl leading-snug font-medium text-foreground sm:text-[1.75rem]">
            I&apos;m a full stack developer who builds complete web products,
            from the interface people touch to the API and data model behind
            it.
          </p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            On the front end, I care about responsive layouts, clear
            typography, and details that make a product feel considered. On
            the back end, I work across the whole stack — owning both sides
            keeps the whole experience coherent.
          </p>
        </Reveal>

        <div className="mt-10 border-t border-border">
          <Reveal>
            <div className={rowClass}>
              <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
                01 · Frontend
              </p>
              <p className="leading-7 text-muted-foreground">
                Responsive, accessible interfaces with{" "}
                <CursorCard
                  previewTitle="React"
                  previewDescription="Component-based interfaces with hooks and modern React patterns."
                  previewTag="Frontend"
                >
                  React
                </CursorCard>
                ,{" "}
                <CursorCard
                  previewTitle="Next.js"
                  previewDescription="App Router and server components for fast, production-ready web apps."
                  previewTag="Framework"
                >
                  Next.js
                </CursorCard>{" "}
                and{" "}
                <CursorCard
                  previewTitle="TypeScript"
                  previewDescription="Type-safe interfaces and APIs with end-to-end contracts."
                  previewTag="Language"
                >
                  TypeScript
                </CursorCard>
                .
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className={rowClass}>
              <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
                02 · Backend
              </p>
              <p className="leading-7 text-muted-foreground">
                APIs and data models with{" "}
                <CursorCard
                  previewTitle="Node.js"
                  previewDescription="JavaScript runtime for APIs and server-side services."
                  previewTag="Backend"
                >
                  Node.js
                </CursorCard>
                ,{" "}
                <CursorCard
                  previewTitle="Express"
                  previewDescription="Minimal API framework for routing and middleware."
                  previewTag="Backend"
                >
                  Express
                </CursorCard>
                ,{" "}
                <CursorCard
                  previewTitle="MongoDB"
                  previewDescription="Document store for flexible product data models."
                  previewTag="Database"
                >
                  MongoDB
                </CursorCard>{" "}
                and{" "}
                <CursorCard
                  previewTitle="PostgreSQL"
                  previewDescription="Relational database for structured product data and querying."
                  previewTag="Database"
                >
                  PostgreSQL
                </CursorCard>
                .
              </p>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className={rowClass}>
              <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
                03 · Full-stack
              </p>
              <p className="leading-7 text-muted-foreground">
                One owner for UI, API and data — decisions stay connected,
                and the whole experience stays coherent from first click to
                final query.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
