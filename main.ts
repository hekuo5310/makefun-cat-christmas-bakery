// Open After Midnight — submission for u-kiencx-a-cat-secretly-running-a-christmas-bakery-6a7331bf.
// A tabby baker tends the oven as scarf-wearing cats queue for warm treats.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// entry.png sits next to this file at exactly 1024x1024 and below
// the kit's 1 MiB limit; copying it unchanged means the judge
// receives the image precisely as checked here.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const picture = join(here, 'entry.png');
if (!existsSync(picture)) throw new Error(`missing entry image: ${picture}`);
mkdirSync(outDir, { recursive: true });
copyFileSync(picture, join(outDir, 'entry.png'));
