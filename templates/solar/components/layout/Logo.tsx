import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

/** Brand wordmark with a sun/leaf spark mark. `tone` adapts to dark/light surfaces. */
export default function Logo({
  tone = "ink",
  className,
}: {
  tone?: "ink" | "white";
  className?: string;
}) {
  const text = tone === "white" ? "text-white" : "text-ink";
  return (
    <Link
      href="/"
      aria-label={`${site.name} home`}
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span className="relative grid h-9 w-9 place-items-center">
        <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden>
          <circle cx="20" cy="20" r="9" className="fill-accent" />
          <g
            className="origin-center text-accent transition-transform duration-700 group-hover:rotate-45"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          >
            {Array.from({ length: 8 }).map((_, i) => {
              const a = (i * Math.PI) / 4;
              const x1 = 20 + Math.cos(a) * 13;
              const y1 = 20 + Math.sin(a) * 13;
              const x2 = 20 + Math.cos(a) * 17.5;
              const y2 = 20 + Math.sin(a) * 17.5;
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
            })}
          </g>
        </svg>
      </span>
      <span className={cn("font-display text-xl font-semibold tracking-tight", text)}>
        {site.name}
      </span>
    </Link>
  );
}
