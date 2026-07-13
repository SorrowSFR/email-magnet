import Link from "next/link";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { site, footerLinks } from "@/lib/site";
import Logo from "./Logo";
import Reveal from "@/components/ui/Reveal";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="container-x py-16 sm:py-20">
        {/* CTA band */}
        <Reveal className="rounded-5xl border border-white/10 bg-gradient-to-br from-ink-700 to-ink-900 p-8 sm:p-12">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-light leading-tight sm:text-4xl">
                Ready to switch to clean energy?
              </h2>
              <p className="mt-3 text-white/65">
                Get a free, no-pressure consultation and a personalized savings estimate within 24 hours.
              </p>
            </div>
            <Link href="/contact" className="btn-accent shrink-0 text-base">
              Start your free quote
              <ArrowUpRight className="h-5 w-5" />
            </Link>
          </div>
        </Reveal>

        {/* Link columns */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo tone="white" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
              {site.description}
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-white/70">
              <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 hover:text-white">
                <Mail className="h-4 w-4 text-accent" /> {site.email}
              </a>
              <a href={`tel:${site.phone}`} className="flex items-center gap-2.5 hover:text-white">
                <Phone className="h-4 w-4 text-accent" /> {site.phone}
              </a>
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {site.address}
              </p>
            </div>
          </div>

          {footerLinks.map((col) => (
            <div key={col.heading}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
                {col.heading}
              </h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-white/70 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-sm text-white/45 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {site.name} Energy. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white">Privacy</Link>
            <Link href="#" className="hover:text-white">Terms</Link>
            <Link href="#" className="hover:text-white">Cookies</Link>
          </div>
        </div>
      </div>

      {/* Oversized brand watermark */}
      <div aria-hidden className="pointer-events-none select-none overflow-hidden">
        <p className="-mb-6 mt-2 whitespace-nowrap text-center font-display text-[18vw] font-light leading-none text-white/[0.04] sm:-mb-10">
          {site.name}
        </p>
      </div>
    </footer>
  );
}
