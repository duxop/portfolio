// Uploads the licensed footage in public/media to the Vercel Blob store (ADR 0019, ADR 0025).
// Each file keeps its path (media/crusher/belt-1440.mp4), so the site only swaps the base URL.
// Run from apps/web, with the store's token in .env.local (git ignores it):
//   node --env-file=.env.local scripts/upload-media.mjs
// To put only some files, name them: ... upload-media.mjs clinic/clinic-portrait-3.mp4
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { put } from '@vercel/blob';

const PUBLIC = new URL('../public/', import.meta.url).pathname;
const TYPES = { mp4: 'video/mp4', webp: 'image/webp' };
const typeOf = (name) => TYPES[name.split('.').pop()];

if (!process.env.BLOB_READ_WRITE_TOKEN) {
  console.error('BLOB_READ_WRITE_TOKEN is missing. Put the store token in apps/web/.env.local.');
  process.exit(1);
}

const only = process.argv.slice(2);
const entries = await readdir(join(PUBLIC, 'media'), { recursive: true, withFileTypes: true });
const files = entries
  .filter((f) => f.isFile() && typeOf(f.name))
  .map((f) => join(f.parentPath, f.name))
  .filter((f) => !only.length || only.some((o) => f.endsWith(`/media/${o}`)));

let base = '';
for (const file of files) {
  const pathname = relative(PUBLIC, file);
  const body = await readFile(file);
  const blob = await put(pathname, body, {
    access: 'public',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: typeOf(file),
    // Large loops go up in parts, so one dropped request doesn't restart the whole file.
    multipart: body.length > 8_000_000,
  });
  base = new URL(blob.url).origin;
  console.log(`${pathname}  ${(body.length / 1e6).toFixed(1)} MB  ${blob.url}`);
}
console.log(`\n${files.length} files uploaded. The store's base URL: ${base}`);
