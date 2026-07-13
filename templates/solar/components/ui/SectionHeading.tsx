import { cn } from "@/lib/utils";
import AnimatedHeading from "./AnimatedHeading";
import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "ink",
  className,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "ink" | "white";
  className?: string;
}) {
  const isCenter = align === "center";
  return (
    <div
      className={cn(
        "max-w-2xl",
        isCenter && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <Reveal>
          <span
            className={cn(
              "eyebrow",
              tone === "white" && "border-white/20 bg-white/10 text-white/75"
            )}
          >
            {eyebrow}
          </span>
        </Reveal>
      )}
      <AnimatedHeading
        text={title}
        as="h2"
        className={cn(
          "mt-5 font-display text-[clamp(1.9rem,4vw,3.1rem)] font-light leading-[1.05] tracking-[-0.015em]",
          tone === "white" ? "text-white" : "text-ink"
        )}
      />
      {intro && (
        <Reveal delay={0.1}>
          <p
            className={cn(
              "mt-5 text-base leading-relaxed sm:text-lg",
              tone === "white" ? "text-white/65" : "text-ink/60"
            )}
          >
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}
