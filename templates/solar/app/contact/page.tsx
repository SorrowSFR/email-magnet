import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import PageHero from "@/components/sections/PageHero";
import ContactForm from "@/components/sections/ContactForm";
import SmartImage from "@/components/ui/SmartImage";
import Reveal, { Stagger, StaggerItem } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: site.pageMeta.contact.title,
  description: site.pageMeta.contact.description,
};

const details = [
  { icon: Phone, label: "Call us", value: site.phone, href: `tel:${site.phone}` },
  { icon: Mail, label: "Email us", value: site.email, href: `mailto:${site.email}` },
  { icon: MapPin, label: "Visit us", value: site.address },
  { icon: Clock, label: "Hours", value: site.hours },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        imageId="contact-side"
        breadcrumb="Contact"
        eyebrow="Get in touch"
        title="Let's power your future"
        intro="Tell us about your property and goals. You'll get a free consultation and a personalized savings estimate within 24 hours."
      />

      <section className="container-x py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {/* Left — details */}
          <div>
            <Reveal>
              <span className="eyebrow">We&rsquo;d love to hear from you</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-light leading-tight text-ink">
                Speak to a real human, today
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 max-w-md text-base leading-relaxed text-ink/60">
                No call centers, no pressure. Just experienced energy specialists ready to answer
                your questions and map out your savings.
              </p>
            </Reveal>

            <Stagger className="mt-10 grid gap-4 sm:grid-cols-2">
              {details.map((d) => {
                const Icon = d.icon;
                const inner = (
                  <div className="card-surface flex h-full items-start gap-4 p-5 transition-shadow duration-300 hover:shadow-card">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ink text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-ink/45">{d.label}</p>
                      <p className="mt-1 font-medium text-ink">{d.value}</p>
                    </div>
                  </div>
                );
                return (
                  <StaggerItem key={d.label}>
                    {d.href ? <a href={d.href}>{inner}</a> : inner}
                  </StaggerItem>
                );
              })}
            </Stagger>

            <Reveal delay={0.15}>
              <div className="mt-6 overflow-hidden rounded-4xl">
                <SmartImage
                  id="contact-side"
                  fill
                  className="aspect-[16/10] w-full"
                  sizes="(max-width:1024px) 100vw, 45vw"
                />
              </div>
            </Reveal>
          </div>

          {/* Right — form */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Map-style band */}
      <section className="relative overflow-hidden bg-ink py-20 text-white">
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />
        <div className="container-x relative flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="font-display text-3xl font-light leading-tight sm:text-4xl">
              Serving 50+ counties across the coast
            </h2>
            <p className="mt-3 text-white/60">{site.address}</p>
          </div>
          <a href={`tel:${site.phone}`} className="btn-accent shrink-0">
            Call {site.phone}
            <ArrowUpRight className="h-5 w-5" />
          </a>
        </div>
      </section>
    </>
  );
}
