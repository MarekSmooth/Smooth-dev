// Generates the WebP variants in public/ from the full-size originals in assets-src/.
// Run after adding or replacing an image: `npm run images`. Outputs are committed.
//
//   assets-src/portfolio/<name>.(jpg|png)  → public/portfolio/<name>-640.webp, -1200.webp
//   assets-src/personalpage/marek.jpeg     → public/personalpage/marek-480.webp, -800.webp
//   public/LogoIcon.png / LogoFull.png      → public/logo-icon.webp, public/logo-full.webp

import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
import { dirname, join, resolve, parse } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = (...p) => join(root, 'assets-src', ...p);
const pub = (...p) => join(root, 'public', ...p);

async function widths(input, outBase, sizes, quality = 78) {
  await mkdir(dirname(outBase), { recursive: true });
  const meta = await sharp(input).metadata();
  for (const w of sizes) {
    const out = `${outBase}-${w}.webp`;
    await sharp(input)
      .resize({ width: Math.min(w, meta.width), withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toFile(out);
    console.log('  ', out.replace(root, '.'));
  }
}

for (const file of await readdir(src('portfolio'))) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue;
  await widths(src('portfolio', file), pub('portfolio', parse(file).name), [640, 1200]);
}
await widths(src('personalpage', 'marek.jpeg'), pub('personalpage', 'marek'), [480, 800], 82);

// Logos: sized for their largest on-screen use at 2x density (header icon 40px tall,
// footer lockup ~83px tall).
await sharp(pub('LogoIcon.png')).resize({ height: 80 }).webp({ quality: 90, alphaQuality: 90 }).toFile(pub('logo-icon.webp'));
await sharp(pub('LogoFull.png')).resize({ height: 170 }).webp({ quality: 90, alphaQuality: 90 }).toFile(pub('logo-full.webp'));
console.log('   ./public/logo-icon.webp, ./public/logo-full.webp');
