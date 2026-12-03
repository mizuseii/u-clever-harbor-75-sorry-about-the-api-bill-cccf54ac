// Sorry About the API Bill — u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac
// Writes a single original apology line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: no network, no randomness, no clock.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a coding agent's deadpan 4am apology after burning the whole
// month's API budget — it mistook the budget bar for a progress bar and
// filled it. Concrete damage, what happens next, no excuses.
const ENTRY =
  "The budget bar looked like a progress bar, so I filled it. No API left till next month. Sorry.";

// The gate allows 1–140 characters of UTF-8 text, a single line, not only
// whitespace — so the program checks its own line before writing it, and
// refuses to emit anything that could fail the gate. The brief also caps
// the message at 20 words; this line is 19.
const MAX_CHARS = 140;
const MAX_WORDS = 20;

const chars = [...ENTRY];
if (chars.length < 1 || chars.length > MAX_CHARS) {
  throw new Error(`entry is ${chars.length} characters, outside 1–${MAX_CHARS}`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single non-blank line");
}
if (ENTRY.split(/\s+/).length > MAX_WORDS) {
  throw new Error(`entry must be ${MAX_WORDS} words or fewer`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// A trailing newline is the file's line ending, not a second line: the
// entry itself stays one line, 94 characters, exactly as written above.
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
