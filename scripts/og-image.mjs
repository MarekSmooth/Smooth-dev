// Renders scripts/og-image.html to public/og-image.png (1200×630) with headless Chrome.
// Run manually after changing the design: `npm run og-image` (set CHROME_PATH if Chrome
// isn't in the default Windows location). Not part of the build — the PNG is committed.

import { execFileSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const chrome = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const out = join(root, 'public', 'og-image.png');

execFileSync(chrome, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--force-device-scale-factor=1',
  '--window-size=1200,630',
  '--virtual-time-budget=3000',
  `--screenshot=${out}`,
  pathToFileURL(join(root, 'scripts', 'og-image.html')).href,
], { stdio: 'inherit' });

console.log(`Wrote ${out}`);
