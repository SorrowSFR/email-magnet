import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Target, Eye, Heart } from "lucide-react";
import { img } from "@/lib/images";
import { site, stats, process as steps } from "@/lib/site";
import PageHero from "@/components/sections/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import SmartImage from "@/components/ui/SmartImage";
import Reveal, { Stagger, StaggerItem } from "@/components/ui/Reveal";
import Counter from "@/components/ui/Counter";

export const metadata: Metadata = {
  title: site.pageMeta.about.title,
  description: site.pageMeta.about.description,
};

const team = [
  { id: "about-team-1", name: "Elena Marsh", role: "Founder & CEO" },
  { id: "about-team-2", name: "Tomas Reyes", role: "Head of Engineering" },
  { id: "about-team-3", name: "Amara Boateng", role: "Operations Lead" },
  { id: "about-team-4", name: "Sofia Lindqvist", role: "Customer Care Lead" },
];

const values = [
  { icon: Target, title: "Our Mission", text: "Make clean energy accessible, affordable, and effortless for every home and business." },
  { icon: Eye, title: "Our Vision", text: "A grid powered by sunlight and wind — resilient, local, and owned by the people it serves." },
  { icon: Heart, title: "Our Values", text: "Honesty in every quote, craft in every install, and care that lasts long after switch-on." },
];

export default function AboutPage() {
  const cta = img("about-cta");

  return (
    <>
      <PageHero
        imageId="about-hero"
        breadcrumb="About"
        eyebrow={site.about.eyebrow}
        title="People-first power, built to last"
        intro="We're a team of engineers, installers, and clean-energy believers helping communities switch to renewable power — without the stress."
      />

      {/* Story */}
      <section className="container-x py-24 sm:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal direction="right">
            <SmartImage id="about-story" fill className="aspect-[3/2] w-full" sizes="(max-width:1024px) 100vw, 50vw" />
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Our story"
              title="From two engineers to a clean-energy company"
            />
            <Reveal delay={0.1}>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/60">
                {site.about.story.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
            <Stagger className="mt-10 grid grid-cols-3 gap-6 border-t border-ink/10 pt-8">
              {stats.map((s) => (
                <StaggerItem key={s.label}>
                  <p className="font-display text-3xl font-light text-ink sm:text-4xl">
                    <Counter value={s.value} />
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.12em] text-ink/50">{s.label}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Mission / values */}
      <section className="bg-sand py-24 sm:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal direction="right">
            <SmartImage id="about-mission" fill className="aspect-[4/5] w-full" sizes="(max-width:1024px) 100vw, 40vw" />
          </Reveal>
          <div>
            <SectionHeading eyebrow="What drives us" title="Why we do what we do" />
            <Stagger className="mt-10 space-y-5">
              {values.map((v) => {
                const Icon = v.icon;
                return (
                  <StaggerItem key={v.title}>
                    <div className="card-surface flex items-start gap-5 p-6">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ink text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-medium text-ink">{v.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink/55">{v.text}</p>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="container-x py-24 sm:py-32">
        <SectionHeading align="center" eyebrow="How it works" title="Four simple steps to clean power" />
        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <StaggerItem key={s.n}>
              <div className="group h-full rounded-4xl border border-ink/[0.07] bg-white p-7 transition-shadow duration-300 hover:shadow-card">
                <span className="font-display text-5xl font-light text-accent/30 transition-colors group-hover:text-accent">
                  {s.n}
                </span>
                <h3 className="mt-4 font-display text-xl font-medium text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/55">{s.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Team */}
      <section className="bg-sand py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="The team" title="The people behind your power" />
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <StaggerItem key={m.id}>
                <div className="group">
                  <div className="relative aspect-square overflow-hidden rounded-4xl">
                    <SmartImage
                      id={m.id}
                      fill
                      rounded={false}
                      className="absolute inset-0 h-full w-full"
                      imgClassName="transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width:768px) 50vw, 25vw"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-medium text-ink">{m.name}</h3>
                  <p className="text-sm text-ink/55">{m.role}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CTA band */}
      <section className="relative overflow-hidden">
        <div className="relative min-h-[360px]">
          <Image src={cta.src} alt={cta.alt} fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-ink/65" />
          <div className="container-x relative flex min-h-[360px] flex-col items-center justify-center py-16 text-center">
            <Reveal>
              <h2 className="max-w-2xl font-display text-3xl font-light leading-tight text-white sm:text-5xl">
                Join the switch to clean energy
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link href="/contact" className="btn-accent mt-8 text-base">
                Get your free quote
                <ArrowUpRight className="h-5 w-5" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
