import Link from "next/link";
import { ArrowUpRight, TrendingDown, ShieldCheck } from "lucide-react";
import SmartImage from "@/components/ui/SmartImage";
import Reveal from "@/components/ui/Reveal";

export default function FinanceCta() {
  return (
    <section className="container-x py-24 sm:py-32">
      <div className="grid items-stretch gap-6 lg:grid-cols-2">
        <Reveal direction="right">
          <SmartImage
            id="home-finance"
            fill
            className="h-full min-h-[320px]"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </Reveal>

        <Reveal direction="left" delay={0.1}>
          <div className="flex h-full flex-col justify-between gap-8 rounded-4xl bg-gradient-to-br from-ink-700 to-ink-900 p-8 text-white sm:p-12">
            <div>
              <span className="eyebrow border-white/15 bg-white/10 text-white/75">
                Stay in control
              </span>
              <h2 className="mt-5 font-display text-3xl font-light leading-tight sm:text-4xl">
                Stay in control of your finances
              </h2>
              <p className="mt-4 max-w-md text-white/65">
                Lock in predictable energy costs and watch your savings grow month after month.
                Transparent quotes, flexible financing, and zero hidden fees.
              </p>

              <div className="mt-8 space-y-4">
                <Feature icon={TrendingDown} title="Up to 90% lower bills" text="Most homes break even within 6–9 years." />
                <Feature icon={ShieldCheck} title="Zero-down financing" text="Start saving from your very first month." />
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex flex-1 items-center rounded-full bg-white/10 p-1.5 ring-1 ring-white/15">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-transparent px-4 text-sm text-white placeholder:text-white/45 focus:outline-none"
                  aria-label="Email address"
                />
                <Link
                  href="/contact"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-white transition-colors hover:bg-accent-600"
                  aria-label="Get started"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Feature({
  icon: Icon,
  title,
  text,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  text: string;
}) {
  return (
    <div className="flex items-start gap-3.5">
      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent/20 text-accent">
        <Icon className="h-4 w-4" />
      </span>
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-sm text-white/55">{text}</p>
      </div>
    </div>
  );
}
