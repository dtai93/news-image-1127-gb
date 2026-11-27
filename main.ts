// Friday 27 November 2026 world-news image.
// Node standard library only. Copies the entry.png that sits beside this
// file into MAKEFUN_OUTPUT_DIR (or /output when that variable is unset).
// Refuses the copy unless the file is a real PNG, 1024 by 1024, under 1 MiB.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1_048_576;
const SIDE = 1024;
const PNG_SIG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const bytes = readFileSync(source);

if (bytes.length === 0 || bytes.length > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes.length} bytes; need 1..${MAX_BYTES}`);
}

for (let i = 0; i < PNG_SIG.length; i++) {
  if (bytes[i] !== PNG_SIG[i]) {
    throw new Error('entry.png does not start with a PNG signature');
  }
}

if (bytes.toString('ascii', 12, 16) !== 'IHDR') {
  throw new Error('entry.png has no IHDR chunk in the first position');
}

const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== SIDE || height !== SIDE) {
  throw new Error(`entry.png is ${width}x${height}; need ${SIDE}x${SIDE}`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, 'entry.png'));
