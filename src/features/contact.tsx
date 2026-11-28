import { SocialLinks } from "@/components/shared/social-links";

export function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-[1200px] px-5 py-16 text-center sm:px-8 sm:py-24"
    >
      <div className="flex flex-col items-center gap-4">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Contact
        </h2>

        <div className="mx-auto max-w-[720px]">
          <p className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Looking for a full-time developer role.
          </p>
          <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            If you&apos;re hiring, or just want to talk about frontend work,
            I&apos;d like to hear from you.
          </p>
          <SocialLinks className="mt-8 flex items-center justify-center gap-4" />
        </div>
      </div>
    </section>
  );
}
