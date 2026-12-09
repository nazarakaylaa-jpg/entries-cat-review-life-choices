// Your Cat's One-Line Review of Your Life Choices
// Writes the cat's one-line review of its human's life choices into
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic, stdlib only, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "He sold his twenties for a salary, his thirties for a mortgage, and still eats standing up. I eat in the sun, on his chair. One star — would not spend one of my nine lives as him.";

const MAX_CHARS = 199;

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`entry is ${chars} characters, must be 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry must not start or end with whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
