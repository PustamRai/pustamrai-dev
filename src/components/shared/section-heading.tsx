import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  index: string;
  label: string;
  className?: string;
};

export function SectionHeading({ index, label, className }: SectionHeadingProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="rounded-full border border-border px-2.5 py-1 font-mono text-[11px] tracking-[0.18em] text-muted-foreground">
        {index}
      </span>
      <span className="font-mono text-xs tracking-[0.22em] text-muted-foreground uppercase">
        {label}
      </span>
      <span className="h-px flex-1 bg-border" />
      <span className="size-1.5 rounded-full bg-foreground/40" />
    </div>
  );
}
