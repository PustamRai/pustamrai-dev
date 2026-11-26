import Link from "next/link";
import { cacheLife } from "next/cache";


const links = [
  { label: "About", href: "/about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/#contact" },
];

async function getCurrentYear() {
  "use cache"
  cacheLife("max")
  return new Date().getFullYear()
}

export async function Footer() {
  const year = await getCurrentYear()

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="text-sm text-muted-foreground">
          © {year} Pustam Rai
        </p>
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-4 text-sm text-muted-foreground"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/#top" className="transition-colors hover:text-foreground">
            Back to top
          </Link>
        </nav>
      </div>
    </footer>
  );
}
