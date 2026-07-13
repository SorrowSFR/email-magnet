import Image from "next/image";
import Link from "next/link";
import { img } from "@/lib/images";
import AnimatedHeading from "@/components/ui/AnimatedHeading";
import Reveal from "@/components/ui/Reveal";

export default function PageHero({
  imageId,
  eyebrow,
  title,
  intro,
  breadcrumb,
}: {
  imageId: string;
  eyebrow: string;
  title: string;
  intro?: string;
  breadcrumb: string;
}) {
  const bg = img(imageId);
  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="absolute inset-0">
        <Image src={bg.src} alt={bg.alt} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/45" />
      </div>

      <div className="container-x relative flex min-h-[62vh] flex-col justify-end pb-16 pt-40 sm:min-h-[68vh]">
        <Reveal>
          <nav className="mb-6 flex items-center gap-2 text-sm text-white/55">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white/85">{breadcrumb}</span>
          </nav>
        </Reveal>
        <Reveal>
          <span className="eyebrow border-white/20 bg-white/10 text-white/80">{eyebrow}</span>
        </Reveal>
        <AnimatedHeading
          text={title}
          as="h1"
          className="mt-5 max-w-4xl font-display text-[clamp(2.6rem,6vw,5rem)] font-light leading-[1.0] tracking-[-0.02em] text-white"
        />
        {intro && (
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              {intro}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
