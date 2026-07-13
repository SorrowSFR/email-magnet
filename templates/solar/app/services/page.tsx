import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { site, services, process as steps, faqs } from "@/lib/site";
import PageHero from "@/components/sections/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import SmartImage from "@/components/ui/SmartImage";
import Reveal, { Stagger, StaggerItem } from "@/components/ui/Reveal";
import Accordion from "@/components/ui/Accordion";
import WhyChooseUs from "@/components/sections/WhyChooseUs";

export const metadata: Metadata = {
  title: site.pageMeta.services.title,
  description: site.pageMeta.services.description,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        imageId="services-hero"
        breadcrumb="Services"
        eyebrow="Our solutions"
        title="Clean energy, end to end"
        intro="From the first consultation to decades of monitoring, every service is delivered by our own engineers and installers — never subcontracted."
      />

      {/* Alternating service rows */}
      <section className="container-x py-24 sm:py-32">
        <div className="space-y-20 sm:space-y-28">
          {services.map((s, i) => {
            const Icon = s.icon;
            const reversed = i % 2 === 1;
            return (
              <div
                key={s.id}
                id={s.id}
                className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <Reveal
                  direction={reversed ? "left" : "right"}
                  className={reversed ? "lg:order-2" : ""}
                >
                  <SmartImage
                    id={s.image}
                    fill
                    className="aspect-[4/3] w-full"
                    sizes="(max-width:1024px) 100vw, 50vw"
                  />
                </Reveal>

                <div className={reversed ? "lg:order-1" : ""}>
                  <Reveal>
                    <span className="inline-flex items-center gap-2.5">
                      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ink text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-sm font-medium uppercase tracking-[0.16em] text-accent">
                        0{i + 1}
                      </span>
                    </span>
                  </Reveal>
                  <Reveal delay={0.05}>
                    <h2 className="mt-5 font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-light leading-tight text-ink">
                      {s.title}
                    </h2>
                  </Reveal>
                  <Reveal delay={0.1}>
                    <p className="mt-4 text-base leading-relaxed text-ink/60 sm:text-lg">
                      {s.description}
                    </p>
                  </Reveal>
                  <Stagger className="mt-7 grid gap-3 sm:grid-cols-2">
                    {s.features.map((f) => (
                      <StaggerItem key={f}>
                        <div className="flex items-center gap-2.5 text-sm text-ink/75">
                          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent-600">
                            <Check className="h-3 w-3" />
                          </span>
                          {f}
                        </div>
                      </StaggerItem>
                    ))}
                  </Stagger>
                  <Reveal delay={0.15}>
                    <Link href="/contact" className="btn-ghost mt-8 w-fit">
                      Get a quote
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </Reveal>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Process band */}
      <section id="process" className="scroll-mt-24 bg-ink py-24 text-white sm:py-32">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading
                tone="white"
                eyebrow="Our process"
                title="A clear path from quote to switch-on"
                intro="No jargon, no surprises. Here's exactly how we take you from curious to fully powered."
              />
              <Reveal delay={0.1}>
                <Link href="/contact" className="btn-accent mt-8 w-fit">
                  Start step one
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Reveal>
            </div>
            <SmartImage id="services-process" fill className="aspect-[3/2] w-full" sizes="(max-width:1024px) 100vw, 50vw" />
          </div>

          <Stagger className="mt-16 grid gap-px overflow-hidden rounded-4xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <StaggerItem key={s.n}>
                <div className="h-full bg-ink p-7">
                  <span className="font-display text-4xl font-light text-accent">{s.n}</span>
                  <h3 className="mt-4 font-display text-lg font-medium text-white">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{s.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <WhyChooseUs />

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-sand py-24 sm:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="FAQ" title="Questions, answered" />
            <Reveal delay={0.1}>
              <p className="mt-5 text-base leading-relaxed text-ink/60">
                Still curious? Our team is happy to walk you through anything before you commit.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <Link href="/contact" className="btn-primary mt-7 w-fit">
                Talk to an expert
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <Reveal direction="left">
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
