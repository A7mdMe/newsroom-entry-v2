import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

// The runner receives the approved raster unchanged; it does not render the artwork.
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
const artwork = new URL('./entry.png', import.meta.url);
mkdirSync(outputDir, { recursive: true });
copyFileSync(artwork, resolve(outputDir, 'entry.png'));
