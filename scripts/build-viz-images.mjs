// Builds the responsive AVIF/WebP files for the product visualisations.
// To swap an image (for example a clean export without the sparkle mark):
// replace assets-src/viz/<name>.webp (same file name) and run
//   node scripts/build-viz-images.mjs
// No code change is needed: pages refer to the image by name only.
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'assets-src/viz';
const OUT = 'public/images/viz';
export const WIDTHS = [640, 1080, 1600, 2000];

await mkdir(OUT, { recursive: true });
for (const file of (await readdir(SRC)).filter((f) => /\.(webp|png|jpe?g)$/i.test(f))) {
  const name = path.basename(file, path.extname(file));
  const src = sharp(path.join(SRC, file));
  const { width } = await src.metadata();
  for (const w of WIDTHS) {
    const img = src.clone().resize({ width: Math.min(w, width), withoutEnlargement: true });
    await img.clone().avif({ quality: 52, effort: 6 }).toFile(path.join(OUT, `${name}-${w}.avif`));
    await img.clone().webp({ quality: 76 }).toFile(path.join(OUT, `${name}-${w}.webp`));
  }
  console.log('built', name);
}
