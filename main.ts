// One line to get hired by an AI boss.
// The gate wants UTF-8 text of 1 to 200 characters in
// /output/entry.txt, not only white space, so the pitch is checked
// against that limit before anything is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "Hire me — I say 'I don't know' before inventing a citation, not after you catch me.";

const MAX_CHARS = 200;

// Count Unicode code points, not UTF-16 units, so the guard matches
// how the gate counts characters. It is a one-line pitch, so an
// embedded newline fails too, even though the gate would pass it.
const charCount = [...PITCH].length;
if (
  charCount < 1 ||
  charCount > MAX_CHARS ||
  PITCH.trim().length === 0 ||
  PITCH.includes("\n")
) {
  throw new Error(`pitch fails the gate: ${charCount} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH + "\n", "utf8");
