import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SmartImage from "@/components/ui/SmartImage";
import Reveal, { Stagger, StaggerItem } from "@/components/ui/Reveal";
import AnimatedHeading from "@/components/ui/AnimatedHeading";

function OverlayCard({
  id,
  title,
  text,
  className,
}: {
  id: string;
  title: string;
  text: string;
  className?: string;
}) {
  return (
    <div className={`group relative overflow-hidden rounded-4xl ${className ?? ""}`}>
      <SmartImage
        id={id}
        fill
        rounded={false}
        className="absolute inset-0 h-full w-full"
        imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-105"
        sizes="(max-width: 1024px) 100vw, 33vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <h3 className="font-display text-xl font-medium text-white">{title}</h3>
        <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-white/70">{text}</p>
      </div>
    </div>
  );
}

export default function Solutions() {
  return (
    <section className="relative bg-sand py-24 sm:py-32">
      <div className="container-x">
        <div className="text-center">
          <Reveal>
            <span className="text-sm font-medium uppercase tracking-[0.22em] text-accent">
              Power of Wind &amp; Sun
            </span>
          </Reveal>
          <AnimatedHeading
            text="The Right Renewable Energy Solution"
            className="mx-auto mt-4 max-w-3xl font-display text-[clamp(2rem,4.6vw,3.6rem)] font-light leading-[1.04] tracking-[-0.015em] text-ink"
          />
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink/55 sm:text-lg">
              Solar, wind, storage, and hybrid systems — engineered around your site and tuned
              for the lowest possible bill.
            </p>
          </Reveal>
        </div>

        <Stagger
          gap={0.1}
          className="mt-14 grid auto-rows-[minmax(0,1fr)] gap-6 md:grid-cols-3 md:grid-rows-2"
        >
          {/* Tall feature card */}
          <StaggerItem className="md:row-span-2">
            <div className="group relative h-full overflow-hidden rounded-4xl">
              <SmartImage
                id="home-solution-1"
                fill
                rounded={false}
                className="absolute inset-0 h-full w-full"
                imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <h3 className="font-display text-2xl font-medium text-white">Power of Wind</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/75">
                  Onshore and coastal turbines that turn steady breezes into clean, around-the-clock power.
                </p>
                <Link
                  href="/services#wind-energy"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-white"
                >
                  Learn more <ArrowUpRight className="h-4 w-4 text-accent" />
                </Link>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem>
            <SmartImage
              id="home-solution-2"
              fill
              className="h-full min-h-[180px] w-full"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </StaggerItem>

          <StaggerItem>
            <SmartImage
              id="home-solution-3"
              fill
              className="h-full min-h-[180px] w-full"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </StaggerItem>

          <StaggerItem>
            <OverlayCard
              id="home-solution-hybrid"
              title="Hybrid Systems"
              text="Solar + wind + storage working as one to keep you powered in any weather."
              className="h-full min-h-[180px]"
            />
          </StaggerItem>

          <StaggerItem>
            <OverlayCard
              id="home-solution-store"
              title="Store Your Energy"
              text="Smart batteries bank your daytime surplus for night use and outages."
              className="h-full min-h-[180px]"
            />
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
