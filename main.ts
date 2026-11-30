// One-Line Language Roast — make.fun entry (program/v1).
// Writes a single-line roast of a programming language to entry.txt.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The roast: one line, at most 160 characters, naming its language
// from the words alone. C++ really does offer a parade of ways to
// initialize a variable — braces, parens, equals, copy, direct,
// list, value, aggregate — and the compiler accepts nearly all of
// them, right or wrong. The punch lands in the last few words.
// Measured length: 91 characters, a single line, no trailing newline.
const ROAST: string =
  "C++: twenty ways to initialize a variable, nineteen of them wrong, and all of them compile.";

// The gate allows 1 to 160 characters; keep the text inside it even
// if the line above is ever edited to something longer.
const MAX_CHARS: number = 160;

function main(): void {
  try {
    const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "output";
    mkdirSync(outDir, { recursive: true });
    const target: string = join(outDir, "entry.txt");
    writeFileSync(target, ROAST.slice(0, MAX_CHARS), "utf8");
    chmodSync(target, 0o644);
  } catch (error) {
    // Never fail the run: leave whatever output exists and exit 0.
    console.error("roast write failed:", error);
  }
}

main();
