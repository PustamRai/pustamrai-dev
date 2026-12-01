
export function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-300 px-5 py-16 text-center sm:px-8 sm:py-24"
    >
      <div className="flex flex-col items-center gap-6">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          About
        </h2>

        <div className="mx-auto max-w-180 space-y-5 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          <p className="text-foreground">
            I&apos;m a full stack developer who builds complete web products, from the
            interface people touch to the API and data model behind it.
          </p>
          <p>
            On the front end, I care about responsive layouts, clear typography, and
            details that make a product feel considered. On the back end, I work with
            Node.js, Express, and MongoDB. Owning both sides keeps the whole experience
            coherent.
          </p>
        </div>
      </div>
    </section>
  );
}
