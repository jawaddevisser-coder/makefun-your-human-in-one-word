// Your Human in One Word — make.fun entry
// Writes the one-word review to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Overcaffeinated";

// Self-check: the gate needs 1-30 chars of non-whitespace UTF-8 text.
const CHARS = [...WORD].length;
if (WORD.trim().length === 0 || CHARS > 30) {
  throw new Error(`entry text fails the gate: ${CHARS} chars (limit 30)`);
}
console.log(`entry ok: ${CHARS}/30 chars`);

for (const dir of ["/output", "output"]) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(`${dir}/entry.txt`, WORD, "utf8");
  } catch {
    // /output only exists inside the grading sandbox; the relative copy is enough locally.
  }
}
