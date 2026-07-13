// Generates branded SVG placeholders for every image declared in public/images.json.
// Each placeholder uses the slot's exact aspect ratio + pixel size so layouts are
// pixel-accurate before the real Nano Banana Pro images are dropped in.
//
//   node scripts/gen-placeholders.mjs
//
// The brand label and gradient colors can be overridden via env vars — with no
// env vars set, output is byte-identical to the original hardcoded defaults:
//
//   BRAND_NAME=Testco BRAND_C1="#123456" BRAND_C2="#abcdef" BRAND_ACCENT="#ff8800" \
//     node scripts/gen-placeholders.mjs
//
// Output: public/images/placeholders/<id>.svg

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const manifestPath = join(root, "public", "images.json");
const outDir = join(root, "public", "images", "placeholders");

// Default brand identity — deep teal-navy, ocean blue, coral-amber accent.
const DEFAULT_BRAND_NAME = "Renem";
const DEFAULT_C1 = "#0B2A3A";
const DEFAULT_C2 = "#1E6E8C";
const DEFAULT_ACCENT = "#FF6A3D";

const BRAND_NAME = process.env.BRAND_NAME || DEFAULT_BRAND_NAME;
const BRAND_C1 = process.env.BRAND_C1 || DEFAULT_C1;
const BRAND_C2 = process.env.BRAND_C2 || DEFAULT_C2;
const BRAND_ACCENT = process.env.BRAND_ACCENT || DEFAULT_ACCENT;

const usingDefaultColors =
  BRAND_C1 === DEFAULT_C1 && BRAND_C2 === DEFAULT_C2 && BRAND_ACCENT === DEFAULT_ACCENT;

// Deterministic brand gradient pairs (deep teal-navy -> ocean), keyed by hash.
// These are the original hardcoded pairs — kept verbatim so output stays
// byte-identical when no BRAND_* env vars are set.
const DEFAULT_GRADIENTS = [
  ["#0B2A3A", "#1E6E8C"],
  ["#103C52", "#3E8FAD"],
  ["#08212E", "#185169"],
  ["#185169", "#6FB2C9"],
  ["#0B2A3A", "#FF6A3D"],
];

/** Lighten (positive percent) or darken (negative percent) a hex color. */
function shade(hex, percent) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 0xff;
  let g = (n >> 8) & 0xff;
  let b = n & 0xff;
  const target = percent < 0 ? 0 : 255;
  const p = Math.abs(percent);
  r = Math.round((target - r) * p) + r;
  g = Math.round((target - g) * p) + g;
  b = Math.round((target - b) * p) + b;
  return "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");
}

// When brand colors are overridden, derive the same 5-pair structure
// (base pair, lighter pair, darker pair, mid-tone pair, accent pair) from
// the three supplied colors instead of the hardcoded hex values.
const GRADIENTS = usingDefaultColors
  ? DEFAULT_GRADIENTS
  : [
      [BRAND_C1, BRAND_C2],
      [shade(BRAND_C1, 0.18), shade(BRAND_C2, 0.18)],
      [shade(BRAND_C1, -0.18), shade(BRAND_C2, -0.12)],
      [shade(BRAND_C2, -0.12), shade(BRAND_C2, 0.35)],
      [BRAND_C1, BRAND_ACCENT],
    ];

function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function svgFor(img) {
  const w = img.width || 1200;
  const h = img.height || 800;
  const [c1, c2] = GRADIENTS[hash(img.id) % GRADIENTS.length];
  const label = esc(img.id);
  const ratio = esc(img.aspectRatio || "");
  const fontMain = Math.round(Math.min(w, h) * 0.05);
  const fontSub = Math.round(Math.min(w, h) * 0.032);

  // A simple turbine glyph + soft sun motif so placeholders read as "renewable".
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label} placeholder">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c1}"/>
      <stop offset="1" stop-color="${c2}"/>
    </linearGradient>
    <radialGradient id="sun" cx="0.78" cy="0.24" r="0.5">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <rect width="${w}" height="${h}" fill="url(#sun)"/>
  <g transform="translate(${w * 0.5} ${h * 0.46})" stroke="#ffffff" stroke-opacity="0.5" fill="none" stroke-width="${Math.max(2, Math.round(w * 0.004))}">
    <line x1="0" y1="0" x2="0" y2="${h * 0.22}"/>
    <g stroke-linecap="round">
      <line x1="0" y1="0" x2="0" y2="${-h * 0.16}"/>
      <line x1="0" y1="0" x2="${w * 0.12}" y2="${h * 0.07}"/>
      <line x1="0" y1="0" x2="${-w * 0.12}" y2="${h * 0.07}"/>
    </g>
    <circle cx="0" cy="0" r="${Math.max(4, Math.round(w * 0.008))}" fill="#ffffff" fill-opacity="0.7" stroke="none"/>
  </g>
  <text x="50%" y="${h * 0.82}" text-anchor="middle" font-family="Georgia, serif" font-size="${fontMain}" fill="#ffffff" fill-opacity="0.92">${esc(BRAND_NAME)}</text>
  <text x="50%" y="${h * 0.82 + fontMain * 1.1}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="${fontSub}" fill="#ffffff" fill-opacity="0.6">${label} · ${ratio}</text>
</svg>`;
}

const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
await mkdir(outDir, { recursive: true });

let count = 0;
for (const img of manifest.images) {
  await writeFile(join(outDir, `${img.id}.svg`), svgFor(img), "utf8");
  count++;
}

console.log(`Generated ${count} placeholder SVGs in public/images/placeholders/`);
