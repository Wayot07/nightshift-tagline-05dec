// nightshift-tagline-05dec — make.fun "The Nightshift Tagline Contest"
// main.ts: writes one <15-word, 1-100-char tagline to /output/entry.txt.
// Node 22, no network, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_WORDS = 14;
const MAX_CHARS = 100;

const LINE =
  "Nightshift counts the real x402 agent-payments economy on-chain and corrects numbers in public.";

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
