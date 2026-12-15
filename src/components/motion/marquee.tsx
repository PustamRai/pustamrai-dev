import { Asterisk } from "lucide-react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: string[];
  className?: string;
};

function MarqueeRow({ items, hidden = false }: { items: string[]; hidden?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <span
          key={item}
          className="flex items-center gap-6 px-6 font-mono text-xs tracking-[0.22em] whitespace-nowrap text-muted-foreground uppercase sm:text-sm"
        >
          {item}
          <Asterisk className="size-4 text-muted-foreground/50" />
        </span>
      ))}
    </div>
  );
}

export function Marquee({ items, className }: MarqueeProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden border-y border-border py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
        className
      )}
    >
      <div className="animate-marquee flex w-max hover:[animation-play-state:paused]">
        <MarqueeRow items={items} />
        <MarqueeRow items={items} hidden />
      </div>
    </div>
  );
}
