import { cn } from "@/lib/utils";

/** Seamless CSS marquee. Duplicates children for a continuous loop. */
export default function Marquee({
  items,
  className,
  itemClassName,
}: {
  items: string[];
  className?: string;
  itemClassName?: string;
}) {
  const row = (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((item, i) => (
        <span key={i} className={cn("flex items-center gap-10", itemClassName)}>
          <span>{item}</span>
          <span className="text-accent">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={cn("mask-fade-r flex overflow-hidden", className)}>
      <div className="flex animate-marquee whitespace-nowrap">
        {row}
        {row}
      </div>
    </div>
  );
}
