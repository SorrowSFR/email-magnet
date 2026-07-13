import { site, whyChooseUs } from "@/lib/site";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

export default function WhyChooseUs() {
  return (
    <section className="container-x py-24 sm:py-32">
      <SectionHeading
        align="center"
        eyebrow={site.whyChooseUsEyebrow}
        title="Everything your clean-energy switch needs"
        intro="Our commitment to quality, safety, and customer satisfaction measures up to the trustees highest standards across the region."
      />

      <Stagger gap={0.08} className="mt-14 grid gap-px overflow-hidden rounded-4xl border border-ink/[0.07] bg-ink/[0.07] sm:grid-cols-2 lg:grid-cols-3">
        {whyChooseUs.map((point) => {
          const Icon = point.icon;
          return (
            <StaggerItem key={point.title}>
              <div className="group h-full bg-white p-8 transition-colors duration-300 hover:bg-cream">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-white transition-colors duration-300 group-hover:bg-accent">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 font-display text-xl font-medium text-ink">{point.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/55">{point.text}</p>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
}
