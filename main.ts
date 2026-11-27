// Spotlight @crisxai5 entry for make.fun (Node 22, standard library only).
// The entry is the X post itself: an original spotlight card introducing
// @crisxai5 as a must-follow AI & crypto expert, posted publicly from
// @henhensaputro with the image attached and the play code in its text.
// This program only copies POST.json from the repository root to
// /output/POST.json, where the gate reads the post's address — that copy
// is its whole job. The house reads the post's engagement counts (likes +
// reposts + quotes) from X itself after the deadline; nothing written here
// about the post is scored.
//
// Run locally:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
