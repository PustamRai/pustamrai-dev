import { skills } from "@/data/skills";
import { Reveal } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { SectionHeading } from "@/components/shared/section-heading";

export function TechStack() {
  return (
    <section id="skills" className="mx-auto max-w-300 px-5 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <SectionHeading index="02" label="Skills" />
        <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Tech stack
          </h2>
          <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
            {skills.map((group) => `${group.category} ${group.items.length}`).join(" · ")}
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {skills.map((group, groupIndex) => (
          <Reveal key={group.category} delay={groupIndex * 100} className="h-full">
            <SpotlightCard className="h-full rounded-2xl border border-border bg-card/60 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-mono text-xs tracking-[0.22em] text-foreground uppercase">
                  {group.category}
                </h3>
                <span className="font-mono text-xs text-muted-foreground">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </div>
              <ul className="mt-6 grid grid-cols-2 gap-2.5 min-[480px]:grid-cols-3">
                {group.items.map((item) => (
                  <li key={item}>
                    <SpotlightCard className="h-full rounded-xl border border-border bg-background px-3.5 py-3 text-sm text-foreground/90 transition hover:-translate-y-0.5 hover:border-foreground/30">
                      {item}
                    </SpotlightCard>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
