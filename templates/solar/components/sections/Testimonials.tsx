"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, ArrowLeft, ArrowRight, Star } from "lucide-react";
import { img } from "@/lib/images";
import { testimonials } from "@/lib/site";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const t = testimonials[index];
  const avatar = img(t.image);

  const go = (d: number) => {
    setDir(d);
    setIndex((i) => (i + d + testimonials.length) % testimonials.length);
  };

  return (
    <section className="bg-ink py-24 text-white sm:py-32">
      <div className="container-x">
        <SectionHeading
          align="center"
          tone="white"
          eyebrow="Loved by 4,000+ customers"
          title="Real homes, real businesses, real savings"
        />

        <div className="mx-auto mt-14 max-w-3xl text-center">
          <div className="mb-6 flex justify-center">
            <Quote className="h-10 w-10 text-accent" />
          </div>

          <div className="relative min-h-[180px] overflow-hidden">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.blockquote
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -40 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-2xl font-light leading-snug text-white/90 sm:text-3xl"
              >
                &ldquo;{t.quote}&rdquo;
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-center gap-4">
            <div className="relative h-14 w-14 overflow-hidden rounded-full ring-2 ring-white/15">
              <Image src={avatar.src} alt={avatar.alt} fill sizes="56px" className="object-cover" />
            </div>
            <div className="text-left">
              <p className="font-medium">{t.name}</p>
              <p className="text-sm text-white/55">{t.role}</p>
            </div>
            <div className="ml-1 flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-accent text-accent" />
              ))}
            </div>
          </div>

          <div className="mt-10 flex items-center justify-center gap-3">
            <button
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDir(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index ? "w-7 bg-accent" : "w-2 bg-white/25 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:bg-white/10"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
