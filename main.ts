// One Line From Your Suitcase After the Trip
//
// One line, at most 160 characters, spoken by a suitcase right after the
// trip: sat on to close, dragged through airports, stuffed with souvenirs,
// then left unopened by the door. The ache at the end is the point — being
// ignored at home hurts more than anything the trip did to it. The
// guards below keep the entry inside the gate: one clean line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Unpack me or take me again — after being sat on, dragged through airports and stuffed with snow globes, a week unopened by the door hurts most.";

if (line.length > 160) {
  throw new Error(`line is ${line.length} characters, over the 160 limit`);
}
if (line.includes("\n")) {
  throw new Error("line must be one line");
}
if (line.trim() !== line || line.trim().length === 0) {
  throw new Error("line must be non-empty with no leading or trailing space");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`${line} (${line.length}/160 characters)`);
