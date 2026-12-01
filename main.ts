// Placard from 3026 — make.fun entry (program/v1, Node 22, stdlib only).
//
// One sentence of museum copy: a year-3026 gallery wall card explaining an
// ordinary 2026 household object to readers who have never seen one. The
// object is the bedroom chair, and the habit is the one every 2026 household
// kept: clothes worn once and judged not yet dirty were neither washed nor
// put away, so the chair held the pile for weeks at a time. The label keeps
// the flat, official voice of a real curatorial card — catalogue head first
// (object, material, date), then the use, stated without a wink. Fixed
// string constant: no input, no clock, no randomness, no network, so every
// run writes byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The wall card, exactly as the judge will read it.
const PLACARD =
  "Bedroom chair, wood and fabric, 2026, used not for sitting but to hold a growing pile of clothes worn once and judged not yet dirty, which were then neither washed nor put away for weeks at a time.";

// Gate (from RULES.txt / competition.yaml): /output/entry.txt must be UTF-8
// text of 1 to 280 characters, not only white space. The brief also holds
// the card to a single sentence. Refuse to write anything that would ever
// leave that gate.
if (PLACARD.length < 1 || PLACARD.length > 280) {
  throw new Error(`placard is ${PLACARD.length} characters, outside the 1-280 gate`);
}
if (PLACARD.trim().length === 0) {
  throw new Error("placard is only white space");
}
if (PLACARD !== PLACARD.trim()) {
  throw new Error("placard has leading or trailing white space");
}
if (!PLACARD.endsWith(".")) {
  throw new Error("placard must end with a full stop");
}
// One sentence only: the full stop that ends the card must be the only
// sentence-ending punctuation in it, and the card must stay on one line
// with no control characters, so it reads as a single wall-card sentence.
if ((PLACARD.match(/[.!?]/g) ?? []).length !== 1) {
  throw new Error("placard must be a single sentence");
}
if (/[\r\n]/.test(PLACARD)) {
  throw new Error("placard must be a single line");
}
if (/[\u0000-\u001f\u007f]/.test(PLACARD)) {
  throw new Error("placard contains control characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLACARD, "utf8");
