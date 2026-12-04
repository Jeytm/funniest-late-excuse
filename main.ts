// Funniest Late Excuse: One Sentence, Judged
// Writes a single-sentence late-to-a-meeting excuse to /output/entry.txt.
// Gate: UTF-8 text, 1-199 characters, not only whitespace, one sentence.
//
// The joke: a routine GPS reroute escalates into three wildly improbable
// detours (a wedding, a goat auction, a police chase), and the twist at
// the end pays it off — the narrator escapes only because a stranger
// mistakes them for the wedding DJ. Concrete detail, spoken rhythm,
// no stock excuse (no traffic, no broken alarm, no oversleeping).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The excuse. One sentence: absurd escalation, twist at the end.
const EXCUSE =
  "Sorry I'm late — my GPS rerouted me through a wedding, a goat auction, and a police chase, and I only escaped because the bride's uncle mistook me for the DJ.";

// Fail loudly instead of shipping a bad entry: the gate is 1-199
// characters, not only whitespace, exactly one sentence.
if (EXCUSE.length < 1 || EXCUSE.length > 199 || !/\S/.test(EXCUSE)) {
  throw new Error(`Excuse fails the gate at ${EXCUSE.length} characters`);
}
if ((EXCUSE.match(/[.!?]/g) ?? []).length !== 1) {
  throw new Error("Excuse must be exactly one sentence");
}

// The grader reads /output/entry.txt; honour an OUTPUT_DIR override
// only so local runs can point elsewhere, defaulting to /output.
const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, EXCUSE, "utf8");

console.log(`Wrote ${EXCUSE.length} characters to ${outFile}`);
console.log(EXCUSE);
