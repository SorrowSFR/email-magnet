"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Zap, Star } from "lucide-react";
import { img } from "@/lib/images";
import { site } from "@/lib/site";
import Marquee from "@/components/ui/Marquee";

const trust = [
  "Licensed & Insured",
  "25-Year Warranty",
  "Zero-Down Financing",
  "2M+ kWh Generated",
  "In-House Crews",
  "Free Consultation",
];

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);
  const heroImages = [
    img("home-hero"),
    img("services-hero"),
    img("about-hero"),
  ];
  const cardImg = img("home-hero-card");
  
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  // GSAP scroll parallax — background drifts up slower than the page.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const target = el.querySelector("[data-parallax]");
    if (!target) return;
    const ctx = gsap.context(() => {
      gsap.to(target, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative min-h-[100svh] overflow-hidden bg-ink">
      {/* Background image (parallax target) */}
      <div data-parallax className="absolute inset-0 -z-10 will-change-transform bg-ink">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className="scale-110 object-cover"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/45 to-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/30" />
      </div>

      <div className="container-x flex min-h-[100svh] flex-col justify-end pb-12 pt-32 sm:pb-16">
        <div className="grid items-end gap-10 lg:grid-cols-[1.5fr_auto]">
          {/* Headline block */}
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="eyebrow border-white/20 bg-white/10 text-white/80"
            >
              <Zap className="h-3.5 w-3.5 text-accent" /> Clean energy, made effortless
            </motion.span>

            <h1 className="display-h1 mt-6 text-white text-[clamp(2.6rem,7vw,5.6rem)]">
              <Line delay={0.3}>Powering a</Line>
              <Line delay={0.42}>
                <span className="inline-flex items-center gap-3">
                  <span className="inline-grid h-[0.78em] w-[0.78em] place-items-center rounded-full bg-accent align-middle">
                    <Zap className="h-[0.42em] w-[0.42em] fill-white text-white" />
                  </span>
                  Greener
                </span>
              </Line>
              <Line delay={0.54}>Future with</Line>
              <Line delay={0.66}>
                <span className="italic text-ocean-200">Renewable Energy</span>
              </Line>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.7 }}
              className="mt-7 max-w-md text-base leading-relaxed text-white/70 sm:text-lg"
            >
              Harness clean, reliable, and sustainable energy solutions for your home,
              business, and community.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.7 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Link href="/contact" className="btn bg-white text-ink hover:bg-cream">
                Get started
                <span className="grid h-6 w-6 place-items-center rounded-full bg-ink text-white">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
              <Link href="/services" className="btn border border-white/25 text-white hover:bg-white/10">
                Explore solutions
              </Link>
            </motion.div>
          </div>

          {/* Floating price card */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.7, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="hidden w-[300px] lg:block"
          >
            <div className="card-surface overflow-hidden p-3">
              <div className="flex items-center justify-between px-2 py-1.5">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-ink/50">
                    24-hour solar system
                  </p>
                  <p className="font-display text-2xl text-ink">$5,260</p>
                </div>
                <span className="flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent-600">
                  <Star className="h-3 w-3 fill-accent-600" /> 4.9
                </span>
              </div>
              <div className="relative mt-2 aspect-[4/5] overflow-hidden rounded-[1.4rem]">
                <Image src={cardImg.src} alt={cardImg.alt} fill sizes="300px" className="object-cover" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Trust marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-12 border-t border-white/10 pt-6"
        >
          <Marquee
            items={trust}
            itemClassName="text-sm font-medium uppercase tracking-[0.14em] text-white/60"
          />
        </motion.div>
      </div>

      {/* contact strip */}
      <div className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 rotate-90 text-xs uppercase tracking-[0.3em] text-white/40 xl:block">
        <a href={`tel:${site.phone}`} className="pointer-events-auto">
          {site.phone}
        </a>
      </div>
    </section>
  );
}

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ delay, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}
