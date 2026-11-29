import Link from "next/link";
import { cacheLife } from "next/cache";
import { navLinks } from "@/data/nav-links";
import { SocialLinks } from "./social-links";

async function getCurrentYear() {
  "use cache"
  cacheLife("max")
  return new Date().getFullYear()
}

export async function Footer() {
  const year = await getCurrentYear()

  return (
    <footer className="border-t border-border">
          <div className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 sm:py-12">
            <div className="grid gap-8 sm:gap-10 md:grid-cols-[1fr_auto]">
              <div className="min-w-0">
                <h2 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Navigate
                </h2>
                <nav
                  aria-label="Footer navigation"
                  className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm text-muted-foreground sm:gap-x-6"
                >
                  <Link
                    href="/#top"
                    className="transition-colors hover:text-foreground"
                  >
                    Home
                  </Link>
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <Link
                    href="/#top"
                    className="transition-colors hover:text-foreground"
                  >
                    Back to top
                  </Link>
                </nav>
              </div>

              <div className="min-w-0 md:justify-self-end">
                <h2 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Connect
                </h2>
                <SocialLinks className="mt-5 grid w-fit grid-cols-3 gap-2.5 sm:gap-3 [&>a]:grid [&>a]:size-10 [&>a]:place-items-center [&>a]:rounded-lg [&>a]:border [&>a]:border-border" />
              </div>
            </div>

            <div className="mt-8 border-t border-border pt-6 sm:mt-10">
              <p className="text-xs text-muted-foreground sm:text-sm">
                © {year} Pustam Rai. All rights reserved.
              </p>
            </div>
          </div>
    </footer>
  );
}
