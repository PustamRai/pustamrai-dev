
export function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1200px] px-5 py-16 text-center sm:px-8 sm:py-24"
    >
      <div className="flex flex-col items-center gap-6">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          About
        </h2>

        <div className="mx-auto max-w-[720px] space-y-5 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          <p className="text-foreground">
            I&apos;m Pustam, a frontend-focused full stack developer based in
            Sindhuli, Nepal. I care most about the interface people actually
            touch — responsive layouts, clear typography, and details that make
            a product feel considered.
          </p>
          <p>
            I also work across the stack. Node.js, Express and MongoDB let me
            take an idea from interface to API and data model without handing it
            off, which keeps the whole experience coherent.
          </p>
          <p>
            I&apos;m looking for a full-time developer role where I can keep
            doing that kind of end-to-end work, with most of my time on the
            frontend.
          </p>
        </div>
      </div>
    </section>
  );
}
