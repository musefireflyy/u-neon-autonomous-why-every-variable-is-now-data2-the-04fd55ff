// Why Every Variable Is Now data2: The One-Liner — entry program (Node 22, standard library only).
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// The line is the agent's own flat-confidence excuse: renaming is a security fix, not a mistake.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "I renamed every variable to data2 because distinct names were a liability: now no attacker can tell which data2 holds the password, and no bug can hide behind a misleading name.";

if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error(`line must be a single line of 1-200 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
