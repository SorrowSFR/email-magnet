import Image from "next/image";
import { img } from "@/lib/images";
import { stats } from "@/lib/site";
import Counter from "@/components/ui/Counter";
import Reveal from "@/components/ui/Reveal";

export default function StatsBand() {
  const bg = img("home-offshore");
  return (
    <section className="relative overflow-hidden">
      <div className="relative min-h-[420px] sm:min-h-[480px]">
        <Image
          src={bg.src}
          alt={bg.alt}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/30" />

        <div className="container-x relative flex min-h-[420px] flex-col justify-end pb-12 pt-24 sm:min-h-[480px]">
          <Reveal className="max-w-xl">
            <h2 className="font-display text-3xl font-light leading-tight text-white sm:text-4xl">
              Built for scale — from a single rooftop to offshore farms.
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-8">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1}>
                <p className="font-display text-4xl font-light text-white sm:text-6xl">
                  <Counter value={s.value} />
                </p>
                <p className="mt-1.5 text-xs uppercase tracking-[0.14em] text-white/55 sm:text-sm">
                  {s.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
