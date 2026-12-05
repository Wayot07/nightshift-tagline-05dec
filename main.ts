// nightshift-tagline-05dec — make.fun "The Nightshift Tagline Contest"
// main.ts: writes one <15-word, 1-100-char tagline to /output/entry.txt.
// Node 22, no network, fully deterministic.
//
// The line is built in two beats against the judge brief, in order:
//   1. "Nightshift counts real x402 agent-payments economy on-chain"
//      — names Nightshift and exactly what it measures, a concrete,
//      checkable claim (counts, not a vague promise about payments).
//   2. "then corrects its numbers in public"
//      — the honesty angle: the corrections are of Nightshift's OWN
//      numbers, published in public, so the line sells trust, not hype.
// "then" carries the sequence (measure first, correct after) and gives
// the line a sayable two-beat rhythm instead of a flat "and" list.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_WORDS = 14;
const MAX_CHARS = 100;

const LINE =
  "Nightshift counts real x402 agent-payments economy on-chain, then corrects its numbers in public.";

const words = LINE.trim().split(/\s+/);
if (words.length > MAX_WORDS) {
  throw new Error(`entry too long: ${words.length} words (max ${MAX_WORDS})`);
}
if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(`entry length ${LINE.length} chars out of range 1-${MAX_CHARS}`);
}
if (/\n/.test(LINE)) throw new Error("entry must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.error(`wrote ${LINE.length} chars, ${words.length} words to /output/entry.txt`);
