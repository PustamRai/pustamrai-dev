import { FiGithub, FiLinkedin } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";
import { socialLinks } from "@/data/social-links";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const icons = {
  github: FiGithub,
  linkedin: FiLinkedin,
  x: FaXTwitter,
};

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      {socialLinks.map((link) => {
        const Icon = icons[link.icon];
        return (
          <Tooltip key={link.label}>
            <TooltipTrigger
              render={
                <a
                  href={link.href}
                  aria-label={link.label}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                />
              }
            >
              <Icon className="size-5" />
            </TooltipTrigger>
            <TooltipContent>{link.label}</TooltipContent>
          </Tooltip>
        );
      })}
    </div>
  );
}
