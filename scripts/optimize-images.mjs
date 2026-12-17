// Makes the WebP files the site serves from the source images in public/clients.
// Run after adding or replacing a client image: node scripts/optimize-images.mjs
import sharp from 'sharp';
import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const dir = path.resolve('public/clients');
const files = (await readdir(dir)).filter((f) => /\.(png|jpe?g)$/i.test(f));

for (const f of files) {
  const src = path.join(dir, f);
  const base = f.replace(/\.(png|jpe?g)$/i, '');
  const isShot = base.startsWith('work-');
  // Work screens: a full-width frame (1600) and a half-width one for phones and lists (800).
  // Logos: shown at most ~240px wide, so 480 covers 2x screens.
  const widths = isShot ? [1600, 800] : [480];
  for (const w of widths) {
    const out = path.join(dir, isShot && w !== 1600 ? `${base}-${w}.webp` : `${base}.webp`);
    await sharp(src)
      .resize({ width: w, withoutEnlargement: true })
      .webp(isShot ? { quality: 78, effort: 6 } : { quality: 90, alphaQuality: 100, effort: 6 })
      .toFile(out);
    const [a, b] = await Promise.all([stat(src), stat(out)]);
    console.log(`${path.basename(out)}  ${Math.round(a.size / 1024)} KB -> ${Math.round(b.size / 1024)} KB`);
  }
}
