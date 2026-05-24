import { readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const CARDS_DIR = join(import.meta.dirname, '../public/images/cards');
const MANIFEST_PATH = join(CARDS_DIR, 'manifest.json');
const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif']);

const entries = await readdir(CARDS_DIR, { withFileTypes: true });
const images = entries
  .filter((entry) => entry.isFile())
  .map((entry) => entry.name)
  .filter((name) => IMAGE_EXTENSIONS.has(name.slice(name.lastIndexOf('.')).toLowerCase()))
  .sort((a, b) => a.localeCompare(b));

await writeFile(MANIFEST_PATH, `${JSON.stringify(images, null, 2)}\n`);
console.log(`Wrote ${images.length} image(s) to ${MANIFEST_PATH}`);
