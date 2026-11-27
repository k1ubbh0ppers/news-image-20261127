// News-image entry for 27 November 2026. The image beside this file is the
// whole entry: a front page summing up the day in six stories. This program
// only places a copy of it where the grader looks for it.
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const IMAGE = 'entry.png';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, IMAGE), join(outDir, IMAGE));
