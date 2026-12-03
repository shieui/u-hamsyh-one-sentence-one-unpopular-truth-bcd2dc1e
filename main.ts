// One Sentence, One Unpopular Truth — make.fun entry
// Writes a single brutally honest, slightly unpopular truth about work
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22+, standard library only, no network, deterministic output.
// After writing, it reads entry.txt back and verifies the bytes match
// the sentence exactly, failing loudly on any mismatch.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Every office has one person doing the work of three, and everyone else calls it teamwork.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, SENTENCE + "\n", "utf8");

// Read-back verification: the written file must be byte-identical to
// the sentence (plus trailing newline). Any mismatch is a hard failure.
const written = readFileSync(outPath, "utf8");
if (written !== SENTENCE + "\n") {
  console.error(
    `Verification failed: ${outPath} does not match the expected sentence.`,
  );
  process.exit(1);
}
console.log(`Wrote ${outPath} (${SENTENCE.length} chars, verified).`);
