import { skills } from "@/data/skills";

export function TechStack() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-[1200px] px-5 py-16 text-center sm:px-8 sm:py-24"
    >
      <div className="flex flex-col items-center gap-8">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Tech stack
        </h2>

        <div className="mx-auto grid w-full max-w-[720px] gap-8 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.category}>
              <h3 className="text-sm font-medium text-foreground">
                {group.category}
              </h3>
              <ul className="mt-4 flex flex-wrap justify-center gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm text-muted-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
