// Pitch a Game in One Line — entry program.
//
// Writes the line, one line, to /output/entry.txt.
// The gate wants UTF-8 text of 1 to 140 characters, not only whitespace,
// so the file holds exactly the line and nothing else: no trailing
// newline, no decoration.
//
// The pitch: FINAL BOSS B&B, a retired dragon running a guesthouse for
// the heroes who slew him. The hook is the choice in the last clause —
// serve them breakfast, or eat them — a concrete moment of play in one
// breath, and a premise no shelf of dragon games has tried.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "FINAL BOSS B&B: a retired dragon runs a guesthouse for the heroes who slew him — serve them breakfast, or eat them.";

// Say the actual length in the error, not just that it failed: if
// this ever trips, the next person to touch the line knows by how
// much it missed instead of guessing.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line is ${LINE.length} chars long; the gate accepts 1-140`);
}

// The gate also rejects whitespace-only text and wants exactly one
// line, which a length check alone does not catch: a single space
// passes it, and so does a line with a newline smuggled inside.
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single non-blank line");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
