import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SmartImage from "@/components/ui/SmartImage";
import Reveal from "@/components/ui/Reveal";
import AnimatedHeading from "@/components/ui/AnimatedHeading";

export default function About() {
  return (
    <section className="container-x py-24 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal>
            <span className="eyebrow">Who we are</span>
          </Reveal>
          <AnimatedHeading
            text="Who We Are and Why We Care"
            className="mt-5 font-display text-[clamp(2rem,4.4vw,3.4rem)] font-light leading-[1.04] tracking-[-0.015em] text-ink"
          />
        </div>
        <div className="flex items-end">
          <Reveal delay={0.1}>
            <p className="text-base leading-relaxed text-ink/60 sm:text-lg">
              That&rsquo;s why we work closely with homeowners, businesses, and communities
              to design and install solar, wind, and hybrid energy systems that make real impact.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal direction="up">
          <SmartImage
            id="home-about-tall"
            className="h-full"
            imgClassName="h-full"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
        </Reveal>

        <Reveal direction="up" delay={0.12} className="flex flex-col gap-6">
          <SmartImage
            id="home-about-wide"
            fill
            className="aspect-[3/2] w-full"
            sizes="(max-width: 1024px) 100vw, 55vw"
          />
          <div className="card-surface flex flex-1 flex-col justify-between gap-6 p-7 sm:p-9">
            <p className="font-display text-xl font-light leading-snug text-ink sm:text-2xl">
              From <span className="text-accent">consultation</span> to installation, we make
              your energy journey easy and worry-free. We <span className="text-accent">believe</span>{" "}
              renewable energy isn&rsquo;t just an option anymore — it&rsquo;s a responsibility.
            </p>
            <Link href="/about" className="btn-ghost w-fit">
              Join our team
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
