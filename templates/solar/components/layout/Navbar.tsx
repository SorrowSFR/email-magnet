"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import Logo from "./Logo";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="container-x pt-4">
        <nav
          className={cn(
            "flex items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-all duration-500 sm:px-5",
            scrolled
              ? "border-ink/10 bg-cream/85 shadow-soft backdrop-blur-xl"
              : "border-white/15 bg-white/10 backdrop-blur-md"
          )}
        >
          <Logo tone={scrolled ? "ink" : "white"} />

          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      scrolled ? "text-ink/80 hover:text-ink" : "text-white/85 hover:text-white",
                      active && (scrolled ? "text-ink" : "text-white")
                    )}
                  >
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className={cn(
                          "absolute inset-0 -z-10 rounded-full",
                          scrolled ? "bg-ink/[0.07]" : "bg-white/15"
                        )}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className={cn(
                "hidden items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium transition-colors sm:inline-flex",
                scrolled ? "bg-ink text-white hover:bg-ink-700" : "bg-white text-ink hover:bg-cream"
              )}
            >
              Get a Quote
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              className={cn(
                "grid h-10 w-10 place-items-center rounded-full transition-colors md:hidden",
                scrolled ? "bg-ink/[0.06] text-ink" : "bg-white/15 text-white"
              )}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 -z-10 md:hidden"
          >
            <div className="absolute inset-0 bg-ink/95 backdrop-blur-xl" />
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } } }}
              className="relative flex h-full flex-col justify-center gap-2 px-8"
            >
              {nav.map((item) => (
                <motion.li
                  key={item.href}
                  variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                >
                  <Link
                    href={item.href}
                    className="block py-3 font-display text-4xl font-light text-white"
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
              <motion.li
                variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                className="mt-6"
              >
                <Link href="/contact" className="btn-accent w-full">
                  Get a Quote <ArrowUpRight className="h-4 w-4" />
                </Link>
                <p className="mt-6 text-sm text-white/50">{site.phone}</p>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
