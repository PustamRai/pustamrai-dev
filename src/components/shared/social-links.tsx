import { FaLinkedin, FaSquareGithub } from "react-icons/fa6";
import { socialLinks } from "@/data/social-links";

const icons = {
  github: FaSquareGithub,
  linkedin: FaLinkedin,
};

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      {socialLinks.map((link) => {
        const Icon = icons[link.icon];
        return (
          <a
            key={link.label}
            href={link.href}
            aria-label={link.label}
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            <Icon className="size-5" />
          </a>
        );
      })}
    </div>
  );
}
