// Maps the delivered magnific_*.jpg renders to their manifest slots, copies them
// into public/images/<filename>, and updates each entry's real pixel dimensions.
//
//   node scripts/apply-images.mjs "<source-folder>"

import { readFile, writeFile, copyFile, mkdir, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import sharp from "sharp";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const manifestPath = join(root, "public", "images.json");
const outDir = join(root, "public", "images");

const sourceDir = process.argv[2];
if (!sourceDir) {
  console.error("Usage: node scripts/apply-images.mjs \"<source-folder>\"");
  process.exit(1);
}

const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const files = (await readdir(sourceDir)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
await mkdir(outDir, { recursive: true });

const matched = [];
const missing = [];

for (const spec of manifest.images) {
  const compact = spec.id.replace(/-/g, "");
  // Require the trailing dash so e.g. "homehero" doesn't match "homeherocard".
  const file = files.find((f) => f.toLowerCase().startsWith(`magnific_${compact}-`));
  if (!file) {
    missing.push(spec.id);
    continue;
  }
  const src = join(sourceDir, file);
  const dest = join(outDir, spec.filename);
  await copyFile(src, dest);
  try {
    const meta = await sharp(src).metadata();
    if (meta.width && meta.height) {
      spec.width = meta.width;
      spec.height = meta.height;
    }
  } catch {
    /* keep manifest dims if sharp can't read */
  }
  matched.push({ id: spec.id, file, dims: `${spec.width}x${spec.height}` });
}

await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n", "utf8");

console.log(`Applied ${matched.length}/${manifest.images.length} images:`);
for (const m of matched) console.log(`  ${m.id.padEnd(22)} <- ${m.file}  (${m.dims})`);
if (missing.length) console.log(`\nMISSING (${missing.length}): ${missing.join(", ")}`);
