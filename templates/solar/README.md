# Solivara — Renewable Energy Website

A high-conversion, multi-page marketing site for an invented solar & wind brand
(**Solivara**), built with Next.js 15 (App Router), React 19, TypeScript, Tailwind
CSS, Framer Motion, GSAP + ScrollTrigger, and Lenis smooth scroll.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home — hero, who-we-are, solutions bento, stats band, why-us, finance CTA, testimonials |
| `/about` | Story, mission/values, 4-step process, team, CTA band |
| `/services` | 6 alternating service rows, process band, why-us, FAQ accordion |
| `/contact` | Validated quote form (UI-only), contact details, coverage band |

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (all pages prerender static)
```

## Images — Nano Banana Pro workflow

All imagery is driven by a single manifest: **`public/images.json`**. Every entry
holds the slot, exact aspect ratio + pixel size, alt text, target filename, and a
self-contained **Nano Banana Pro (Gemini 3 Pro Image) JSON prompt**.

The site currently renders **branded SVG placeholders** so every layout is
pixel-accurate before the real images exist.

**To drop in the real renders:**

1. Generate each image in Nano Banana Pro using its `prompt` object from
   `public/images.json`, at the listed `width`×`height`.
2. Save each as `public/images/<filename>` (e.g. `public/images/home-hero.jpg`).
3. In `lib/images.ts`, set `USE_PLACEHOLDERS = false`.

Regenerate placeholders any time with:

```bash
node scripts/gen-placeholders.mjs
```

## Brand

- **Name:** Solivara · **Tagline:** Powering a Greener Future with Renewable Energy
- **Palette:** deep teal-navy `#0B2A3A`, ocean blues, warm coral accent `#FF6A3D`, cream `#F6F8F9`
- **Type:** Fraunces (display) + Inter (UI)

All copy lives in `lib/site.ts`.

## Animation

- **Lenis** smooth scroll (`components/providers/SmoothScroll.tsx`), synced to GSAP ticker
- **GSAP ScrollTrigger** hero parallax
- **Framer Motion** scroll reveals, staggered grids, word-mask headings, magnetic buttons,
  testimonial slider, FAQ accordion, animated counters
- Fully **`prefers-reduced-motion`** aware — smooth scroll and transitions disable gracefully.
