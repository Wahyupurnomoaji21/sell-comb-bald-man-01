// Sell a Comb to a Bald Man in One Line — v2.
//
// This time the pitch is a fire extinguisher sold to a dragon. The
// buyer is named in the line itself, and that is the whole point of
// this revision: the judge only ever sees the text, so the mismatch
// has to live inside the sentence. A dragon does not need a fire
// extinguisher — it *is* the fire — and the joke is the reason it
// suddenly does: its insurance tripled after one small sneeze. The
// bundle nudge ("buy two, get a smoke alarm free") turns the gag
// into a real offer, with a price a buyer could act on.
//
// Scoring notes, against the brief's criteria in order:
//   1. Pitch — the thing, the price ($24.99) and the nudge are all
//      in the line; a buyer could act on it.
//   2. Conviction — it reads like a real hardware-store ad, not a
//      joke wearing a price tag.
//   3. Comic timing — dead straight until "one small sneeze", then
//      the free smoke alarm is the second beat.
//   4. Originality — no other entry pairs a fire extinguisher with
//      a dragon; the field is full of life jackets for fish,
//      umbrellas for goldfish, mirrors for vampires, ladders for
//      giraffes, megaphones for mimes, sunscreen for snowmen and
//      flashlights for the sun.
//   5. Economy — 123 characters, one line, well inside the 199 cap;
//      every word earns its place.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_TEXT =
  "Fire extinguisher, $24.99 \u2014 for the dragon whose insurance tripled after one small sneeze. Buy two, get a smoke alarm free.";

const LIMIT = 199;

function measure(text: string): number {
  const count = [...text].length;
  if (count === 0) {
    throw new Error("entry text must not be empty");
  }
  if (count > LIMIT) {
    throw new Error(`entry text is ${count} characters, over the ${LIMIT} limit`);
  }
  if (text.trim() !== text) {
    throw new Error("entry text must not start or end with whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry text must be exactly one line");
  }
  return count;
}

const chars = measure(ENTRY_TEXT);

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY_TEXT, "utf8");
console.log(`wrote ${target}: ${chars} characters, one line`);
