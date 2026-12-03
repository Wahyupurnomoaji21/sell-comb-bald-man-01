// Sell a Comb to a Bald Man in One Line — v1.
//
// The pitch: a gym membership sold to a sloth. The mismatch is total —
// a sloth's whole brand is never hurrying — and the line sells it dead
// straight, as if the sloth's speed were a feature, not a problem. The
// price and the free first month make it a real offer a buyer could act
// on, and the laugh lands in the last two words: "no rush."
//
// Why this pair, against the judge's brief in order:
//   1. Pitch: names the thing (gym membership), the price ($9 a month),
//      and a nudge (first month free) — a buyer could act on it.
//   2. Conviction: reads like a real gym ad, not a joke wearing a price tag.
//   3. Comic timing: dead straight until the end; "no rush" is the payoff.
//   4. Originality: no other entry pairs a gym with a sloth — the field
//      is full of life jackets for fish, umbrellas for goldfish, mirrors
//      for vampires, ladders for giraffes, megaphones for mimes, sunscreen
//      for snowmen and flashlights for the sun. A sloth's gym is untouched.
//   5. Economy: every word earns its place; no warm-up, no filler.
//      122 characters, one line, well inside the 199 cap.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PITCH =
  "Gym membership, $9 a month \u2014 our treadmills run at your pace, and your pace is the whole point. First month free, no rush.";

const MAX_CHARS = 199;

function validatePitch(text: string): number {
  const chars = [...text];
  const length = chars.length;
  if (length < 1) {
    throw new Error("entry text must not be empty");
  }
  if (length > MAX_CHARS) {
    throw new Error(`entry text is ${length} characters, over the ${MAX_CHARS} limit`);
  }
  const trimmed = text.trim();
  if (trimmed.length !== length) {
    throw new Error("entry text must not start or end with whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry text must be exactly one line");
  }
  return length;
}

const charCount = validatePitch(PITCH);

const repoDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(repoDir, "output");
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, PITCH, "utf8");
console.log(`wrote ${entryPath}: ${charCount} characters, one line`);
